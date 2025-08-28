<?php
// Set headers first
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    echo '{"status":"options_ok"}';
    exit;
}

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] != 'POST') {
    http_response_code(405);
    echo '{"success":false,"message":"Method not allowed"}';
    exit;
}

// Get input
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// Check if we got data
if (!$data) {
    echo '{"success":false,"message":"No data received"}';
    exit;
}

// Extract fields
$name = isset($data['user_name']) ? $data['user_name'] : '';
$email = isset($data['user_email']) ? $data['user_email'] : '';
$phone = isset($data['user_phone']) ? $data['user_phone'] : '';
$subject = isset($data['subject']) ? $data['subject'] : '';
$message = isset($data['message']) ? $data['message'] : '';

// Basic check
if (empty($name) || empty($email)) {
    echo '{"success":false,"message":"Name and email required"}';
    exit;
}

// Try to send email
$to = 'info@eclean.live';
$subj = 'Quote Request: ' . $subject;
$body = "Name: $name\nEmail: $email\nPhone: $phone\nMessage: $message";
$headers = 'From: info@eclean.live';

$sent = mail($to, $subj, $body, $headers);

if ($sent) {
    echo '{"success":true,"message":"Request sent successfully"}';
} else {
    echo '{"success":false,"message":"Failed to send email"}';
}
?>