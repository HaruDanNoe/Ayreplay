<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "../config/db.php";

$employee = "tester";
$today = date("Y-m-d");

$res = $conn->query("
    SELECT * FROM time_logs
    WHERE employee_name = '$employee'
    AND log_date = '$today'
    ORDER BY id DESC
    LIMIT 1
");

if ($res->num_rows === 0) {
    echo json_encode([
        "timedIn" => false,
        "onBreak" => false,
        "timeIn" => null,
        "timeOut" => null,
        "breakStart" => null
    ]);
    exit;
}

$log = $res->fetch_assoc();

$timedIn = $log["time_in"] && !$log["time_out"];
$onBreak = $log["break_start"] && !$log["break_end"];

echo json_encode([
    "timedIn"    => $timedIn,
    "onBreak"    => $onBreak,
    "timeIn"     => $log["time_in"],
    "timeOut"    => $log["time_out"],
    "breakStart" => $onBreak ? $log["break_start"] : null
]);
