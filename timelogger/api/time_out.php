<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "../config/db.php";

$employee = "tester";
$today = date("Y-m-d");

$res = $conn->query("
  SELECT * FROM time_logs
  WHERE employee_name='$employee'
  AND log_date='$today'
  AND time_out IS NULL
");

if ($res->num_rows === 0) {
  echo json_encode(["error" => "No active Time In"]);
  exit;
}

$row = $res->fetch_assoc();

$timeIn = strtotime($row["time_in"]);
$timeOut = time();
$totalSeconds = $timeOut - $timeIn;

/* subtract break time if exists */
if ($row["break_start"] && $row["break_end"]) {
    $breakSeconds =
        strtotime($row["break_end"]) -
        strtotime($row["break_start"]);
    $totalSeconds -= $breakSeconds;
}

$totalHours = round($totalSeconds / 3600, 2);

$conn->query("
  UPDATE time_logs
  SET time_out = NOW(),
      total_hours = $totalHours
  WHERE id = {$row['id']}
");

echo json_encode([
    "success" => "Time Out recorded",
    "hours" => $totalHours
]);
