<?php
session_start();
if(!isset($_SESSION['admin_logged_in'])){
    header("Location: admin_login.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Admin Dashboard - Malvar Bat Cave Cafe</title>
<link rel="stylesheet" href="../css/admin_style.css">
</head>
<body>
<div class="sidebar">
    <h2>Bat Cave Admin</h2>
    <ul>
        <li><a href="#">Dashboard</a></li>
        <li><a href="#">Reservations</a></li>
        <li><a href="#">Reports</a></li>
        <li><a href="admin_logout.php">Logout</a></li>
    </ul>
</div>

<div class="main-content">
    <h1>Welcome, Admin!</h1>
    <div class="table-container">
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Purpose</th>
                    <th>Persons</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Proof</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>1</td>
                    <td>Juan Dela Cruz</td>
                    <td>2025-11-14</td>
                    <td>2:00 PM</td>
                    <td>Study</td>
                    <td>5</td>
                    <td>₱250</td>
                    <td>Pending</td>
                    <td>—</td>
                    <td>Pending</td>
                    <td>
                        <button class="approve">Approve</button>
                        <button class="reject">Reject</button>
                        <button class="cancel">Cancel</button>
                    </td>
                </tr>
                <!-- Add more sample rows here for testing -->
            </tbody>
        </table>
    </div>
</div>
</body>
</html>