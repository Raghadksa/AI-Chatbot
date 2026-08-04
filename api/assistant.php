<?php

ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');

require __DIR__ . '/../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'error' => 'الطريقة غير مسموحة'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

$prompt = trim($input['prompt'] ?? '');

if ($prompt === '') {
    http_response_code(400);
    echo json_encode([
        'error' => 'الرجاء إدخال رسالة'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if (!defined('COHERE_API_KEY') || empty(COHERE_API_KEY)) {
    http_response_code(500);
    echo json_encode([
        'error' => 'مفتاح Cohere غير موجود في config.php'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$url = "https://api.cohere.com/v2/chat";

$body = [
    "model" => "command-a-03-2025",
    "messages" => [
        [
            "role" => "user",
            "content" => $prompt
        ]
    ]
];

$ch = curl_init($url);

curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        "Authorization: Bearer " . COHERE_API_KEY,
        "Content-Type: application/json"
    ],
    CURLOPT_POSTFIELDS => json_encode($body),
    CURLOPT_TIMEOUT => 30,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2
]);

$response = curl_exec($ch);

if ($response === false) {
    http_response_code(500);
    echo json_encode([
        "error" => curl_error($ch)
    ], JSON_UNESCAPED_UNICODE);
    curl_close($ch);
    exit;
}

$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$data = json_decode($response, true);

if ($httpCode != 200) {
    http_response_code($httpCode);
    echo json_encode([
        "error" => "Cohere API Error",
        "http_code" => $httpCode,
        "response" => $data
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$reply = "";

if (isset($data["message"]["content"][0]["text"])) {
    $reply = $data["message"]["content"][0]["text"];
} elseif (isset($data["text"])) {
    $reply = $data["text"];
} else {
    $reply = "لم يتم العثور على رد من Cohere.";
}

echo json_encode([
    "reply" => $reply
], JSON_UNESCAPED_UNICODE);