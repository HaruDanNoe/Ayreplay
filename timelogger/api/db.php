<?php
$conn = new mysqli("localhost", "root", "", "timelogger");
if ($conn->connect_error) {
  die(json_encode(["error" => "DB connection failed"]));
}
?>
