<?php
// Temporary helper to generate a password hash for local development only.
// Usage: http://localhost/MALVARCAFE/admin/make_hash.php?pw=yourpassword
ini_set('display_errors', 1);
error_reporting(E_ALL);
if(!isset($_GET['pw'])){
    echo '<form method="get"><input name="pw" placeholder="password"><button type="submit">Generate hash</button></form>';
    exit;
}
$pw = $_GET['pw'];
if($pw === ''){
    echo 'Password is empty';
    exit;
}
echo '<p>Password: ' . htmlspecialchars($pw) . '</p>';
echo '<p>Hash:</p>';
echo '<pre>' . password_hash($pw, PASSWORD_DEFAULT) . '</pre>';
echo '<p>Copy the hash and run the SQL to update your admin row.</p>';
?>
