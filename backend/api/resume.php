<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    exit;
}

$fileParam = $_GET['file'] ?? null;
$pathParam = $_GET['path'] ?? null;

if (!$fileParam && !$pathParam) {
    http_response_code(400);
    echo 'Missing file parameter';
    exit;
}

$baseDir = dirname(__DIR__) . '/uploads/resumes/';

if ($pathParam) {
    $normalized = str_replace('\\', '/', $pathParam);
    $basename = basename($normalized);
    $candidate = $baseDir . $basename;
} else {
    $basename = basename(str_replace('\\', '/', $fileParam));
    $candidate = $baseDir . $basename;
}

if (!is_file($candidate)) {
    http_response_code(404);
    echo 'Resume file not found';
    exit;
}

$ext = strtolower(pathinfo($basename, PATHINFO_EXTENSION));
$mimeTypes = [
    'pdf' => 'application/pdf',
    'doc' => 'application/msword',
    'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

header('Content-Type: ' . ($mimeTypes[$ext] ?? 'application/octet-stream'));
header('Content-Disposition: inline; filename="' . basename($basename) . '"');
header('Content-Length: ' . filesize($candidate));
readfile($candidate);
