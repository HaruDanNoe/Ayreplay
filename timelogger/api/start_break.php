<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "../config/db.php";

$employee = "tester";
$today = date("Y-m-d");

$log = $conn->query("
    SELECT * FROM time_logs
    WHERE employee_name='$employee'
    AND log_date='$today'
    AND time_out IS NULL
")->fetch_assoc();

if (!$log) {
    echo json_encode(["error" => "Not timed in"]);
    exit;
}

if ($log['break_start'] && !$log['break_end']) {
    echo json_encode(["error" => "Break already started"]);
    exit;
}

$conn->query("
    UPDATE time_logs
    SET break_start = NOW(), break_end = NULL
    WHERE id = {$log['id']}
");

echo json_encode(["success" => "Break started"]);
