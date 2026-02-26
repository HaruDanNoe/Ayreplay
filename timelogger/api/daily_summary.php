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
  ORDER BY id DESC
  LIMIT 1
");

if ($res->num_rows === 0) {
  echo json_encode([
    "time_in" => null,
    "time_out" => null,
    "total_hours" => 0,
    "status" => "Not Present"
  ]);
  exit;
}

$row = $res->fetch_assoc();

$status = "Completed";

if ($row["time_in"] && !$row["time_out"]) {
  $status = "Working";
}

echo json_encode([
  "time_in" => $row["time_in"],
  "time_out" => $row["time_out"],
  "total_hours" => $row["total_hours"] ?? 0,
  "status" => $status
]);
