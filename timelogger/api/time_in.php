<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require "../config/db.php";

$employee = "tester";
$today = date("Y-m-d");

$check = $conn->query("
  SELECT id FROM time_logs
  WHERE employee_name='$employee'
  AND log_date='$today'
  AND time_out IS NULL
");

if ($check->num_rows > 0) {
  echo json_encode(["error" => "Already timed in"]);
  exit;
}

$conn->query("
  INSERT INTO time_logs (employee_name, time_in, log_date)
  VALUES ('$employee', NOW(), '$today')
");

echo json_encode(["success" => "Time In recorded"]);
