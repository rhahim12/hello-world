<?php
// Permet les requêtes cross-origin (fetch)
header('Access-Control-Allow-Origin: *'); 

header('Content-Type: application/json');
// $users = [
//     "name" => ["rhahim","corali","sandrine"],
//     "age" => [20, 30, 35],
// ];

$user = [
    "name" => "rhahim",
    "age" => 22
];
$users = [
    $user,
    [ "name"=> "corali", "age"=>30],
    [ "name"=> "sandrine", "age"=>36],
];
// $users = [ "Alice", "Bob", "Charlie"];

echo json_encode($users);
// echo json_encode($ages);




?>