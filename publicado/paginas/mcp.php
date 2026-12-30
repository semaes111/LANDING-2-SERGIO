<?php
declare(strict_types=1);

/**
 * Servidor MCP de Diettissima: https://diettissima.es/mcp
 *
 * Solo lectura y sin estado. Responde con los datos públicos de la web, que scripts/generar.mjs deja en mcp.json. No usa
 * base de datos, no guarda nada y no tiene acceso a datos de pacientes.
 *
 * Atiende la versión 2026-07-28 del protocolo, en la que cada petición lleva su versión en «_meta», y las anteriores, que
 * empiezan con «initialize». Las herramientas se describen en src/data/herramientas.json.
 */

const VERSION_MODERNA = '2026-07-28';
const VERSIONES_ANTERIORES = ['2025-11-25', '2025-06-18', '2025-03-26'];
const TAMANO_MAXIMO = 65536;

const PETICION_NO_VALIDA = -32600;
const METODO_DESCONOCIDO = -32601;
const PARAMETROS_NO_VALIDOS = -32602;
const JSON_NO_VALIDO = -32700;
const CABECERA_DISTINTA = -32020;
const VERSION_NO_ADMITIDA = -32022;

function responder(int $estado, ?array $mensaje = null): never
{
    http_response_code($estado);
    if ($mensaje !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['jsonrpc' => '2.0'] + $mensaje, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    }
    exit;
}

function rechazar(int $estado, mixed $id, int $codigo, string $texto, ?array $datos = null): never
{
    $error = ['code' => $codigo, 'message' => $texto] + ($datos === null ? [] : ['data' => $datos]);
    responder($estado, ['id' => $id, 'error' => $error]);
}

function cabecera(string $nombre): ?string
{
    return $_SERVER['HTTP_' . strtoupper(strtr($nombre, '-', '_'))] ?? null;
}

/** Los nombres que no caben en una cabecera llegan como =?base64?...?= */
function sinBase64(?string $valor): ?string
{
    return $valor !== null && preg_match('/^=\?base64\?(.*)\?=$/', $valor, $m) ? (string) base64_decode($m[1], true) : $valor;
}

function sinTildes(string $texto): string
{
    return strtr(mb_strtolower($texto), ['á' => 'a', 'é' => 'e', 'í' => 'i', 'ó' => 'o', 'ú' => 'u', 'ü' => 'u', 'ñ' => 'n']);
}

/** Las tres preguntas que más se parecen al texto, o todas si no hay texto o ninguna se parece. */
function buscarPreguntas(array $preguntas, string $texto): array
{
    preg_match_all('/[a-z0-9]{4,}/', sinTildes($texto), $palabras);
    // Basta el principio de cada palabra: «incluida» encuentra «incluye», y «financiar», «financiación».
    $raices = array_unique(array_map(fn(string $p): string => substr($p, 0, 5), $palabras[0]));
    $puntos = [];
    foreach ($preguntas as $i => ['q' => $q, 'a' => $a]) {
        $puntos[$i] = 0;
        foreach ($raices as $raiz) {
            // Coincidir en la pregunta vale el doble que en la respuesta
            $puntos[$i] += 2 * preg_match("/\\b$raiz/", sinTildes($q)) + preg_match("/\\b$raiz/", sinTildes($a));
        }
    }
    $puntos = array_filter($puntos);
    arsort($puntos);
    return $puntos ? array_map(fn(int $i): array => $preguntas[$i], array_slice(array_keys($puntos), 0, 3)) : $preguntas;
}

/** Ejecuta una herramienta. Lanza InvalidArgumentException, con la explicación, si los argumentos no valen. */
function ejecutar(string $herramienta, object $argumentos, array $datos): string
{
    switch ($herramienta) {
        case 'consultar_precios':
            return $datos['precios'];
        case 'consultar_contacto':
            return $datos['contacto'];
        case 'buscar_preguntas':
            $texto = $argumentos->texto ?? '';
            if (!is_string($texto) || mb_strlen($texto) > 200) {
                throw new InvalidArgumentException('«texto» debe ser un texto de 200 caracteres como máximo.');
            }
            $encontradas = buscarPreguntas($datos['preguntas'], $texto);
            return implode("\n\n", array_map(fn(array $p): string => "**{$p['q']}**\n{$p['a']}", $encontradas));
        case 'preparar_cita':
            $servicio = $argumentos->servicio ?? null;
            $modalidad = $argumentos->modalidad ?? null;
            $franja = $argumentos->franja ?? null;
            if (!is_string($servicio) || !isset($datos['servicios'][$servicio])) {
                throw new InvalidArgumentException('«servicio» debe ser uno de estos: ' . implode(', ', array_keys($datos['servicios'])) . '.');
            }
            if (!in_array($modalidad, [null, 'presencial', 'online'], true)) {
                throw new InvalidArgumentException('«modalidad» debe ser presencial u online.');
            }
            if (!in_array($franja, [null, 'mañana', 'tarde'], true)) {
                throw new InvalidArgumentException('«franja» debe ser mañana o tarde.');
            }
            $preferencias = array_filter([$modalidad, $franja === null ? null : "por la $franja"]);
            $mensaje = "Hola, quiero reservar {$datos['servicios'][$servicio]}." . ($preferencias ? ' Prefiero ' . implode(', ', $preferencias) . '.' : '');
            return "Enlace: https://wa.me/{$datos['whatsapp']}?text=" . rawurlencode($mensaje)
                . "\n\nMensaje: «{$mensaje}»"
                . "\n\nLa cita no está pedida todavía: la persona tiene que abrir el enlace y enviar el mensaje. No añadas datos de salud.";
    }
    throw new LogicException("Herramienta sin programar: $herramienta");
}

ini_set('display_errors', '0');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    responder(204);
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, OPTIONS');
    rechazar(405, null, PETICION_NO_VALIDA, 'Servidor MCP de Diettissima: usa POST. Ficha: https://diettissima.es/.well-known/mcp/server-card.json');
}

$cuerpo = (string) file_get_contents('php://input', false, null, 0, TAMANO_MAXIMO + 1);
if (strlen($cuerpo) > TAMANO_MAXIMO) {
    rechazar(413, null, PETICION_NO_VALIDA, 'Petición demasiado grande.');
}
$peticion = json_decode($cuerpo, false, 32);
if ($peticion === null) {
    rechazar(400, null, JSON_NO_VALIDO, 'El cuerpo no es JSON válido.');
}
$id = is_object($peticion) ? $peticion->id ?? null : null;
if (!is_object($peticion) || ($peticion->jsonrpc ?? null) !== '2.0' || !is_string($peticion->method ?? null) || !(is_null($id) || is_string($id) || is_int($id))) {
    rechazar(400, null, PETICION_NO_VALIDA, 'No es una petición JSON-RPC 2.0 válida.');
}
$metodo = $peticion->method;
$parametros = is_object($peticion->params ?? null) ? $peticion->params : new stdClass();
if ($id === null) {
    responder(202); // Notificación: se acepta y no lleva respuesta
}

$version = is_object($parametros->_meta ?? null) ? $parametros->_meta->{'io.modelcontextprotocol/protocolVersion'} ?? null : null;
$versionCabecera = cabecera('MCP-Protocol-Version');
$moderna = $version !== null || $versionCabecera === VERSION_MODERNA;
$admitidas = [VERSION_MODERNA, ...VERSIONES_ANTERIORES];

if ($moderna && $versionCabecera !== $version) {
    rechazar(400, $id, CABECERA_DISTINTA, 'La cabecera MCP-Protocol-Version no coincide con la versión de _meta.');
}
if ($moderna ? $version !== VERSION_MODERNA : $versionCabecera !== null && !in_array($versionCabecera, VERSIONES_ANTERIORES, true)) {
    rechazar(400, $id, VERSION_NO_ADMITIDA, 'Versión del protocolo no admitida.', ['supported' => $admitidas, 'requested' => $versionCabecera]);
}
if ($moderna && cabecera('Mcp-Method') !== $metodo) {
    rechazar(400, $id, CABECERA_DISTINTA, 'La cabecera Mcp-Method no coincide con el método.');
}
if ($moderna && $metodo === 'tools/call' && sinBase64(cabecera('Mcp-Name')) !== ($parametros->name ?? null)) {
    rechazar(400, $id, CABECERA_DISTINTA, 'La cabecera Mcp-Name no coincide con la herramienta.');
}

$datos = json_decode((string) file_get_contents(__DIR__ . '/mcp.json'), true, 32, JSON_THROW_ON_ERROR);
$capacidades = ['tools' => new stdClass()];
$contestar = fn(array $resultado) => responder(200, ['id' => $id, 'result' => $resultado + ($moderna
    ? ['resultType' => 'complete', '_meta' => ['io.modelcontextprotocol/serverInfo' => $datos['servidor']]]
    : [])]);
$guardable = $moderna ? ['ttlMs' => 3600000, 'cacheScope' => 'public'] : [];

if ($metodo === 'tools/list') {
    // «properties» vacío tiene que salir como {} y no como []
    $herramientas = json_decode((string) json_encode($datos['herramientas']));
    foreach ($herramientas as $herramienta) {
        $herramienta->inputSchema->properties = (object) $herramienta->inputSchema->properties;
    }
    $contestar(['tools' => $herramientas] + $guardable);
}
if ($metodo === 'tools/call') {
    $nombre = $parametros->name ?? null;
    if (!is_string($nombre) || !in_array($nombre, array_column($datos['herramientas'], 'name'), true)) {
        rechazar(200, $id, PARAMETROS_NO_VALIDOS, 'Herramienta desconocida.');
    }
    $argumentos = is_object($parametros->arguments ?? null) ? $parametros->arguments : new stdClass();
    try {
        $contestar(['content' => [['type' => 'text', 'text' => ejecutar($nombre, $argumentos, $datos)]], 'isError' => false]);
    } catch (InvalidArgumentException $e) {
        $contestar(['content' => [['type' => 'text', 'text' => $e->getMessage()]], 'isError' => true]);
    }
}
if ($moderna && $metodo === 'server/discover') {
    $contestar(['supportedVersions' => $admitidas, 'capabilities' => $capacidades, 'instructions' => $datos['instrucciones']] + $guardable);
}
if (!$moderna && $metodo === 'initialize') {
    $pedida = $parametros->protocolVersion ?? null;
    $contestar([
        'protocolVersion' => in_array($pedida, VERSIONES_ANTERIORES, true) ? $pedida : VERSIONES_ANTERIORES[0],
        'capabilities' => $capacidades,
        'serverInfo' => $datos['servidor'],
        'instructions' => $datos['instrucciones'],
    ]);
}
if (!$moderna && $metodo === 'ping') {
    responder(200, ['id' => $id, 'result' => new stdClass()]);
}
rechazar($moderna ? 404 : 200, $id, METODO_DESCONOCIDO, 'Método desconocido.');
