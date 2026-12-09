-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 09, 2026 at 05:16 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `coffee_lang`
--

-- --------------------------------------------------------

--
-- Table structure for table `activity_logs`
--

CREATE TABLE `activity_logs` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `user_type` enum('customer','rider','cashier','admin','system') DEFAULT 'system',
  `action` varchar(100) NOT NULL,
  `entity_type` varchar(50) DEFAULT NULL,
  `entity_id` int(11) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `activity_logs`
--

INSERT INTO `activity_logs` (`id`, `user_id`, `user_type`, `action`, `entity_type`, `entity_id`, `description`, `ip_address`, `user_agent`, `created_at`) VALUES
(1, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:10:46'),
(2, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:15:19'),
(3, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:15:57'),
(4, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:19:33'),
(5, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:21:45'),
(6, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:24:08'),
(7, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:34:26'),
(8, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:36:36'),
(9, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:40:04'),
(10, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:40:35'),
(11, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:41:02'),
(12, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:42:07'),
(13, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:42:16'),
(14, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:43:45'),
(15, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 10:48:45'),
(16, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 11:44:59'),
(17, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 11:45:42'),
(18, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 11:47:59'),
(19, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 11:51:01'),
(20, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 14:59:32'),
(21, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 15:14:55'),
(22, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 15:18:53'),
(23, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 15:21:38'),
(24, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 15:47:47'),
(25, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 16:25:30'),
(26, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 16:32:47'),
(27, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 16:34:44'),
(28, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-18 18:48:05'),
(29, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-19 08:33:16'),
(30, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 05:45:29'),
(31, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 07:15:06'),
(32, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 07:17:34'),
(33, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 07:20:51'),
(34, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 07:24:18'),
(35, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 07:24:36'),
(36, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 07:27:54'),
(37, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 07:41:13'),
(38, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 07:41:17'),
(39, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 07:41:42'),
(40, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 07:44:41'),
(41, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 07:44:47'),
(42, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 07:45:29'),
(43, 8, '', 'remote_access_enter', 'branch_remote_access', 2, 'Super Admin accessed branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 07:48:49'),
(44, 8, '', 'remote_access_exit', 'branch_remote_access', 2, 'Super Admin exited branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 07:49:00'),
(45, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 08:26:53'),
(46, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:43:26'),
(47, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:43:28'),
(48, 8, '', 'remote_access_enter', 'branch_remote_access', 2, 'Super Admin accessed branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:45:12'),
(49, 8, '', 'remote_access_exit', 'branch_remote_access', 2, 'Super Admin exited branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:45:46'),
(50, 8, '', 'remote_access_enter', 'branch_remote_access', 2, 'Super Admin accessed branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:45:50'),
(51, 8, '', 'remote_access_exit', 'branch_remote_access', 2, 'Super Admin exited branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:46:03'),
(52, 8, '', 'remote_access_enter', 'branch_remote_access', 4, 'Super Admin accessed branch GIO COFFEE SHOP (GIO  TEST).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:56:02'),
(53, 8, '', 'remote_access_exit', 'branch_remote_access', 4, 'Super Admin exited branch GIO COFFEE SHOP (GIO  TEST).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:56:05'),
(54, 8, '', 'remote_access_enter', 'branch_remote_access', 4, 'Super Admin accessed branch GIO COFFEE SHOP (GIO  TEST).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:56:12'),
(55, 8, '', 'remote_access_exit', 'branch_remote_access', 4, 'Super Admin exited branch GIO COFFEE SHOP (GIO  TEST).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 08:56:16'),
(56, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 12:32:26'),
(57, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 12:39:49'),
(58, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 12:39:55'),
(59, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 12:42:09'),
(60, 8, '', 'remote_access_enter', 'branch_remote_access', 6, 'Super Admin accessed branch DSASDASDAS (TEST TEST).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 13:06:49'),
(61, 8, '', 'remote_access_exit', 'branch_remote_access', 6, 'Super Admin exited branch DSASDASDAS (TEST TEST).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 13:07:03'),
(62, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 13:16:32'),
(63, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 13:17:00'),
(64, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 13:17:15'),
(65, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-20 13:17:28'),
(66, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 13:19:38'),
(67, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (AA12 UserSS1).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 13:19:49'),
(68, 8, '', 'remote_access_enter', 'branch_remote_access', 2, 'Super Admin accessed branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 13:19:51'),
(69, 8, '', 'remote_access_exit', 'branch_remote_access', 2, 'Super Admin exited branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 13:19:57'),
(70, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Branch dashboard (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 13:24:30'),
(71, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-20 13:36:38'),
(72, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 02:41:33'),
(73, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Branch dashboard (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 05:07:36'),
(74, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 07:14:36'),
(75, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:14:40'),
(76, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:14:44'),
(77, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 07:33:25'),
(78, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 07:34:29'),
(79, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Branch dashboard (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:34:59'),
(80, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 07:35:12'),
(81, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '127.0.0.1', NULL, '2026-09-21 07:35:12'),
(82, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 07:35:12'),
(83, NULL, 'rider', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 07:43:57'),
(84, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 07:49:23'),
(85, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 07:50:10'),
(86, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Branch dashboard (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:51:38'),
(87, 8, '', 'remote_access_enter', 'branch_remote_access', 2, 'Super Admin accessed branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:51:41'),
(88, 8, '', 'remote_access_exit', 'branch_remote_access', 2, 'Super Admin exited branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:51:42'),
(89, 8, '', 'remote_access_enter', 'branch_remote_access', 6, 'Super Admin accessed branch DSASDASDAS (TEST TEST).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:51:45'),
(90, 8, '', 'remote_access_exit', 'branch_remote_access', 6, 'Super Admin exited branch DSASDASDAS (TEST TEST).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:51:48'),
(91, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:51:50'),
(92, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:51:58'),
(93, 8, '', 'remote_access_enter', 'branch_remote_access', 2, 'Super Admin accessed branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:52:01'),
(94, 8, '', 'remote_access_exit', 'branch_remote_access', 2, 'Super Admin exited branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 07:59:23'),
(95, 8, '', 'remote_access_enter', 'branch_remote_access', 1, 'Super Admin accessed branch Main Branch (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 08:01:33'),
(96, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Main Branch (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 08:01:37'),
(97, 8, '', 'remote_access_enter', 'branch_remote_access', 2, 'Super Admin accessed branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 08:01:41'),
(98, 8, '', 'remote_access_exit', 'branch_remote_access', 2, 'Super Admin exited branch asdasd (12 12).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 08:02:55'),
(99, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 09:15:29'),
(100, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Branch dashboard (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 09:20:34'),
(101, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Branch dashboard (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 09:20:42'),
(102, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Branch dashboard (ADMIN ADMIN).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 09:36:39'),
(103, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 09:40:29'),
(104, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 09:49:44'),
(105, 8, '', 'remote_access_enter', 'branch_remote_access', 5, 'Super Admin accessed branch DON ANDRES COFFEE LANG (test test).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 13:51:28'),
(106, 8, '', 'remote_access_exit', 'branch_remote_access', 5, 'Super Admin exited branch DON ANDRES COFFEE LANG (test test).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 14:00:21'),
(107, 8, '', 'login', NULL, NULL, 'User logged in', '::1', NULL, '2026-09-21 15:06:59'),
(108, 8, '', 'remote_access_exit', 'branch_remote_access', 1, 'Super Admin exited branch Branch dashboard (Admin User).', '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 15:08:58'),
(109, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 15:25:37'),
(110, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 15:35:34'),
(111, NULL, 'rider', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 15:36:47'),
(112, 8, '', 'remote_access_exit', 'branch_remote_access', 7, 'Super Admin exited branch IPIL (test test).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 15:45:43'),
(113, 8, '', 'remote_access_exit', 'branch_remote_access', 7, 'Super Admin exited branch IPIL (test test).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 15:48:59'),
(114, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 15:50:08'),
(115, 8, '', 'remote_access_exit', 'branch_remote_access', 7, 'Super Admin exited branch IPIL (test test).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 15:51:03'),
(116, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 15:51:43'),
(117, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:03:19'),
(118, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:13:59'),
(119, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:14:04'),
(120, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:14:04'),
(121, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:14:05'),
(122, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:14:05'),
(123, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:14:05'),
(124, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:14:05'),
(125, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:14:06'),
(126, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:14:41'),
(127, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:15:28'),
(128, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:28:07'),
(129, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 16:31:36'),
(130, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:35:18'),
(131, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 16:35:55'),
(132, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:47:18'),
(133, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:47:47'),
(134, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-21 16:48:43'),
(135, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:49:02'),
(136, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 16:52:17'),
(137, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 17:04:20'),
(138, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 17:11:31'),
(139, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 17:42:43'),
(140, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 17:47:41'),
(141, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 17:50:14'),
(142, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 18:26:53'),
(143, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 18:35:57'),
(144, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-21 18:59:49'),
(145, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 19:00:56'),
(146, NULL, 'rider', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 19:03:20'),
(147, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 19:03:54'),
(148, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-21 19:04:18'),
(149, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-21 19:47:53'),
(150, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 11:38:42'),
(151, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 11:42:20'),
(152, 8, '', 'remote_access_enter', 'branch_remote_access', 16, 'Super Admin accessed branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Mobile Safari/537.36', '2026-09-22 11:47:08'),
(153, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Mobile Safari/537.36', '2026-09-22 11:47:10'),
(154, 8, '', 'remote_access_enter', 'branch_remote_access', 16, 'Super Admin accessed branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Mobile Safari/537.36', '2026-09-22 11:47:50'),
(155, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 11:48:08'),
(156, NULL, '', 'branch_deactivated', 'branch', 16, 'Branch deactivated: Jusde', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:02:00'),
(157, NULL, '', 'branch_deactivated', 'branch', 21, 'Branch deactivated: 1212', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:03:37'),
(158, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:04:07'),
(159, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:07:51'),
(160, NULL, '', 'branch_deactivated', 'branch', 25, 'Branch deactivated: asdasd', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:12:13'),
(161, NULL, '', 'branch_deactivated', 'branch', 23, 'Branch deactivated: adasd', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:14'),
(162, NULL, '', 'branch_reactivated', 'branch', 16, 'Branch reactivated: Jusde', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:17'),
(163, NULL, '', 'branch_deactivated', 'branch', 16, 'Branch closed: Jusde', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:19'),
(164, NULL, '', 'branch_reactivated', 'branch', 16, 'Branch reactivated: Jusde', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:24'),
(165, NULL, '', 'branch_reactivated', 'branch', 23, 'Branch reactivated: adasd', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:27'),
(166, NULL, '', 'branch_deactivated', 'branch', 23, 'Branch closed: adasd', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:28'),
(167, NULL, '', 'branch_reactivated', 'branch', 23, 'Branch reactivated: adasd', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:30'),
(168, NULL, '', 'branch_deactivated', 'branch', 23, 'Branch closed: adasd', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:33'),
(169, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:15:40'),
(170, NULL, '', 'branch_deactivated', 'branch', 16, 'Branch closed: Jusde', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:34:13'),
(171, 8, '', 'remote_access_exit', 'branch_remote_access', 16, 'Super Admin exited branch Jusde (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:34:25'),
(172, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:55:14'),
(173, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 12:55:45'),
(174, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 13:33:29'),
(175, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 13:50:15'),
(176, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 13:50:20'),
(177, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 13:50:50'),
(178, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 13:56:16'),
(179, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 13:57:33'),
(180, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 13:57:37'),
(181, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 14:04:32'),
(182, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 14:05:00'),
(183, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 14:08:45'),
(184, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 14:09:23'),
(185, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 14:09:36'),
(186, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 14:22:36'),
(187, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 14:22:57'),
(188, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 15:21:01'),
(189, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 15:39:09'),
(190, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 16:35:56'),
(191, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 16:36:06'),
(192, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 16:37:11'),
(193, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 16:37:29'),
(194, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 16:38:03'),
(195, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 16:40:00'),
(196, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:16:59'),
(197, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:17:19'),
(198, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:19:12'),
(199, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:20:24'),
(200, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:20:39'),
(201, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 17:21:49'),
(202, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:22:45'),
(203, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:40:54'),
(204, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 17:50:56'),
(205, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 17:50:59'),
(206, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:55:29'),
(207, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:05:18'),
(208, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:11:40'),
(209, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:13:26'),
(210, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:13:29'),
(211, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:13:37'),
(212, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 18:20:47'),
(213, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:21:49'),
(214, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:27:24'),
(215, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:27:54'),
(216, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:28:08'),
(217, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:28:54'),
(218, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:29:31'),
(219, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:29:35'),
(220, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:29:45'),
(221, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:30:52'),
(222, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:31:22'),
(223, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:33:29'),
(224, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 18:46:04'),
(225, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:50:13'),
(226, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 18:53:14'),
(227, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 18:54:47'),
(228, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:56:21'),
(229, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:57:21'),
(230, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 18:58:41'),
(231, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 18:58:46'),
(232, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 18:59:09'),
(233, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:03:00'),
(234, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:03:31'),
(235, NULL, '', 'branch_deactivated', 'branch', 26, 'Branch closed: IPIL BRANCH', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 19:03:42'),
(236, 8, '', 'remote_access_exit', 'branch_remote_access', 27, 'Super Admin exited branch IPIL BRANCH (Jusde camay).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 19:05:38'),
(237, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:06:17'),
(238, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:08:04'),
(239, 8, '', 'remote_access_exit', 'branch_remote_access', 27, 'Super Admin exited branch IPIL BRANCH (Jusde camay).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 19:08:15'),
(240, 56, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 19:08:47'),
(241, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:08:58'),
(242, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:09:56'),
(243, 58, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:10:31'),
(244, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:12:58'),
(245, 58, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:13:13'),
(246, 59, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:38:15'),
(247, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:38:45'),
(248, 58, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:48:33'),
(249, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 19:54:49'),
(250, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:06:50'),
(251, NULL, '', 'branch_deactivated', 'branch', 27, 'Branch closed: IPIL BRANCH', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:14:25'),
(252, 8, '', 'remote_access_exit', 'branch_remote_access', 27, 'Super Admin exited branch IPIL BRANCH (Jusde camay).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:14:43'),
(253, 8, '', 'remote_access_exit', 'branch_remote_access', 27, 'Super Admin exited branch IPIL BRANCH (Jusde camay).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:15:30'),
(254, 8, '', 'remote_access_enter', 'branch_remote_access', 28, 'Super Admin accessed branch IPIL (JUSDE CAMAY).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:15:33'),
(255, 8, '', 'remote_access_exit', 'branch_remote_access', 28, 'Super Admin exited branch IPIL (JUSDE CAMAY).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:16:58'),
(256, 8, '', 'remote_access_exit', 'branch_remote_access', 27, 'Super Admin exited branch IPIL BRANCH (Jusde camay).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:17:49'),
(257, NULL, '', 'branch_deactivated', 'branch', 28, 'Branch closed: IPIL', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:18:04'),
(258, 8, '', 'remote_access_exit', 'branch_remote_access', 29, 'Super Admin exited branch ADASD (SASD ASD).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:19:53'),
(259, 8, '', 'remote_access_enter', 'branch_remote_access', 30, 'Super Admin accessed branch asdas (jusdehenz hhenz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:19:59'),
(260, 8, '', 'remote_access_exit', 'branch_remote_access', 30, 'Super Admin exited branch asdas (jusdehenz hhenz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:20:15'),
(261, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:20:36'),
(262, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:21:29'),
(263, NULL, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:33:43'),
(264, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:33:55'),
(265, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:34:11'),
(266, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:34:27'),
(267, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:34:40'),
(268, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:34:55'),
(269, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:48:06'),
(270, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:48:14'),
(271, NULL, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:48:22'),
(272, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:51:39'),
(273, NULL, '', 'branch_deactivated', 'branch', 30, 'Branch closed: asdas', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:51:46'),
(274, NULL, '', 'branch_deactivated', 'branch', 29, 'Branch closed: ADASD', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:51:47'),
(275, 8, '', 'remote_access_exit', 'branch_remote_access', 31, 'Super Admin exited branch 12312 (asdas asdas).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:53:04'),
(276, 8, '', 'remote_access_exit', 'branch_remote_access', 32, 'Super Admin exited branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:53:14'),
(277, 8, '', 'remote_access_exit', 'branch_remote_access', 31, 'Super Admin exited branch 12312 (asdas asdas).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:54:30'),
(278, 69, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 20:54:42'),
(279, 8, '', 'remote_access_enter', 'branch_remote_access', 32, 'Super Admin accessed branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:55:52'),
(280, 8, '', 'remote_access_exit', 'branch_remote_access', 32, 'Super Admin exited branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:56:39');
INSERT INTO `activity_logs` (`id`, `user_id`, `user_type`, `action`, `entity_type`, `entity_id`, `description`, `ip_address`, `user_agent`, `created_at`) VALUES
(281, 8, '', 'remote_access_exit', 'branch_remote_access', 32, 'Super Admin exited branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:57:07'),
(282, 8, '', 'remote_access_enter', 'branch_remote_access', 32, 'Super Admin accessed branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:57:08'),
(283, 8, '', 'remote_access_exit', 'branch_remote_access', 32, 'Super Admin exited branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:57:12'),
(284, 8, '', 'remote_access_enter', 'branch_remote_access', 31, 'Super Admin accessed branch 12312 (asdas asdas).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:57:14'),
(285, 8, '', 'remote_access_exit', 'branch_remote_access', 31, 'Super Admin exited branch 12312 (asdas asdas).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:57:19'),
(286, 8, '', 'remote_access_enter', 'branch_remote_access', 32, 'Super Admin accessed branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:57:20'),
(287, 8, '', 'remote_access_exit', 'branch_remote_access', 32, 'Super Admin exited branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:57:36'),
(288, 8, '', 'remote_access_enter', 'branch_remote_access', 32, 'Super Admin accessed branch sdad (123 123).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 20:57:38'),
(289, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:57:50'),
(290, 69, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 20:58:06'),
(291, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 20:59:10'),
(292, 67, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:00:01'),
(293, 67, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:00:20'),
(294, 68, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:00:29'),
(295, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:00:56'),
(296, 72, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:01:07'),
(297, 72, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:05:15'),
(298, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:05:26'),
(299, 68, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:05:41'),
(300, 73, 'rider', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 21:07:08'),
(301, 69, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 21:09:20'),
(302, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:14:55'),
(303, 68, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:16:18'),
(304, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:21:31'),
(305, 68, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:23:27'),
(306, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:23:45'),
(307, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:25:53'),
(308, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:27:24'),
(309, 68, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:27:35'),
(310, 71, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:35:07'),
(311, 73, 'rider', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 21:37:57'),
(312, 68, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 21:45:25'),
(313, 73, 'rider', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 21:46:16'),
(314, 69, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 21:59:06'),
(315, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 22:00:12'),
(316, 8, '', 'remote_access_exit', 'branch_remote_access', 27, 'Super Admin exited branch IPIL BRANCH (Jusde camay).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 22:02:31'),
(317, 8, '', 'remote_access_enter', 'branch_remote_access', 31, 'Super Admin accessed branch 12312 (asdas asdas).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 22:02:50'),
(318, 8, '', 'remote_access_exit', 'branch_remote_access', 31, 'Super Admin exited branch 12312 (asdas asdas).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36', '2026-09-22 22:02:53'),
(319, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 09:34:30'),
(320, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 11:05:54'),
(321, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 16:31:56'),
(322, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 18:57:58'),
(323, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 18:58:38'),
(324, 8, '', 'remote_access_enter', 'branch_remote_access', 31, 'Super Admin accessed branch 12312 (asdas asdas).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36', '2026-10-14 18:59:45'),
(325, 8, '', 'remote_access_exit', 'branch_remote_access', 31, 'Super Admin exited branch 12312 (asdas asdas).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36', '2026-10-14 18:59:52'),
(326, 8, '', 'remote_access_enter', 'branch_remote_access', 33, 'Super Admin accessed branch 1221 (dasd 121).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36', '2026-10-14 18:59:54'),
(327, 8, '', 'remote_access_exit', 'branch_remote_access', 33, 'Super Admin exited branch 1221 (dasd 121).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36', '2026-10-14 19:00:01'),
(328, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 19:55:54'),
(329, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 19:56:44'),
(330, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 20:10:17'),
(331, 75, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 20:11:05'),
(332, 55, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-10-14 20:48:11'),
(333, 56, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-10-14 21:24:27'),
(334, 56, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-10-14 21:24:53');

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `resume_file` varchar(255) DEFAULT NULL,
  `resume_name` varchar(255) DEFAULT NULL,
  `permissions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`permissions`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `branch_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `user_id`, `first_name`, `last_name`, `phone`, `profile_image`, `resume_file`, `resume_name`, `permissions`, `created_at`, `updated_at`, `branch_id`) VALUES
(18, 55, 'Jusde', 'camay', '12121', NULL, NULL, NULL, '{\"manage_products\":true,\"manage_categories\":true,\"manage_orders\":true}', '2026-09-22 19:05:27', '2026-09-22 19:05:27', 27),
(22, 67, 'asdas', 'asdas', '2312', NULL, NULL, NULL, '{\"manage_products\":true,\"manage_categories\":true,\"manage_orders\":true}', '2026-09-22 20:52:09', '2026-09-22 20:52:09', 31),
(23, 68, '123', '123', '12312', NULL, NULL, NULL, '{\"manage_products\":true,\"manage_categories\":true,\"manage_orders\":true}', '2026-09-22 20:52:45', '2026-09-22 20:52:45', 32),
(24, 74, 'dasd', '121', '231', NULL, NULL, NULL, '{\"manage_products\":true,\"manage_categories\":true,\"manage_orders\":true}', '2026-09-22 22:07:18', '2026-09-22 22:07:18', 33);

-- --------------------------------------------------------

--
-- Table structure for table `announcements`
--

CREATE TABLE `announcements` (
  `id` int(11) NOT NULL,
  `message` text NOT NULL,
  `branch_id` int(11) DEFAULT NULL,
  `created_by` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `announcements`
--

INSERT INTO `announcements` (`id`, `message`, `branch_id`, `created_by`, `created_at`) VALUES
(1, 'hello', NULL, 8, '2026-09-21 16:48:03'),
(2, 'hello worlddd', NULL, 8, '2026-09-21 16:49:17'),
(3, 'hello world', NULL, 8, '2026-09-21 16:49:24'),
(4, 'hello?', NULL, 8, '2026-09-21 16:51:57'),
(16, 'hello?', NULL, 8, '2026-10-14 18:58:57'),
(17, 'Low stock alert: test is running low at 1 units in this branch. Please restock soon.', 27, 55, '2026-10-14 19:57:45'),
(18, 'Low stock alert: 1 is running low at 1 units in this branch. Please restock soon.', 27, 55, '2026-10-14 19:57:56'),
(19, 'Low stock alert: 1 has only 1 units left in this branch. Please restock immediately.', 27, 75, '2026-10-14 20:11:24');

-- --------------------------------------------------------

--
-- Table structure for table `branches`
--

CREATE TABLE `branches` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `code` varchar(50) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `branches`
--

INSERT INTO `branches` (`id`, `name`, `code`, `address`, `phone`, `latitude`, `longitude`, `location`, `is_active`, `created_at`, `updated_at`) VALUES
(27, 'IPIL BRANCH', 'IPIL-BRANCH', 'Ladiero Street, Ipil, Zamboanga Sibugay, Philippines', '12121', 7.77664900, 122.58676800, 'Ladiero Street, Ipil, Zamboanga Sibugay, Philippines', 0, '2026-09-22 19:05:27', '2026-09-22 20:14:25'),
(28, 'IPIL', 'IPIL', 'Ipil, Zamboanga Sibugay, Philippines', '12212', 7.77494800, 122.59020500, 'Ipil, Zamboanga Sibugay, Philippines', 0, '2026-09-22 20:15:23', '2026-09-22 20:18:04'),
(29, 'ADASD', 'ADASD', 'Sultan Kudarat, Philippines', 'AASD', 6.69734300, 124.36462100, 'Sultan Kudarat, Philippines', 0, '2026-09-22 20:18:42', '2026-09-22 20:51:47'),
(30, 'asdas', 'ASDAS', 'Pagadian-Zamboanga City Highway, Ipil, Zamboanga Sibugay, Philippines', '2121', 7.78073100, 122.58576500, 'Pagadian-Zamboanga City Highway, Ipil, Zamboanga Sibugay, Philippines', 0, '2026-09-22 20:19:24', '2026-09-22 20:51:46'),
(31, '12312', '12312', 'Don Apolinar Velez Street, Poblacion, Cagayan de Oro, Philippines', '2312', 8.48170000, 124.64670000, 'Don Apolinar Velez Street, Poblacion, Cagayan de Oro, Philippines', 1, '2026-09-22 20:52:09', '2026-09-22 20:52:09'),
(32, 'sdad', 'SDAD', 'Ipil, Zamboanga Sibugay, Philippines', '12312', 7.78192100, 122.58680600, 'Ipil, Zamboanga Sibugay, Philippines', 1, '2026-09-22 20:52:45', '2026-09-22 20:52:45'),
(33, '1221', '1221', 'Don Apolinar Velez Street, Poblacion, Cagayan de Oro, Philippines', '231', 8.48170000, 124.64670000, 'Don Apolinar Velez Street, Poblacion, Cagayan de Oro, Philippines', 1, '2026-09-22 22:07:18', '2026-09-22 22:07:18');

-- --------------------------------------------------------

--
-- Table structure for table `carts`
--

CREATE TABLE `carts` (
  `id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `session_id` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cart_items`
--

CREATE TABLE `cart_items` (
  `id` int(11) NOT NULL,
  `cart_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `size` enum('small','medium','large') DEFAULT 'medium',
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cashiers`
--

CREATE TABLE `cashiers` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `branch_id` int(11) DEFAULT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `resume_file` varchar(255) DEFAULT NULL,
  `resume_name` varchar(255) DEFAULT NULL,
  `employee_id` varchar(20) NOT NULL,
  `total_orders_processed` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cashiers`
--

INSERT INTO `cashiers` (`id`, `user_id`, `branch_id`, `first_name`, `last_name`, `phone`, `profile_image`, `resume_file`, `resume_name`, `employee_id`, `total_orders_processed`, `created_at`, `updated_at`) VALUES
(14, 71, 32, '21', '2121', '12121', NULL, NULL, NULL, 'CASH-2171', 0, '2026-09-22 20:57:04', '2026-09-22 20:57:04'),
(15, 72, 31, 'jusde', 'jusde', '', NULL, NULL, NULL, 'CASH-JU72', 0, '2026-09-22 21:00:15', '2026-09-22 21:00:15'),
(16, 75, 27, 'testtt', 'testtt', '1297312973', NULL, NULL, NULL, 'CASH-TE75', 0, '2026-10-14 20:10:43', '2026-10-14 20:10:43');

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `icon` varchar(255) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `branch_id` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `description`, `image`, `icon`, `sort_order`, `is_active`, `created_at`, `updated_at`, `branch_id`) VALUES
(38, 'DRINK', 'UHAW KA?', '', '', 0, 1, '2026-09-22 19:06:31', '2026-09-22 19:06:31', 27),
(39, '1', '', '', '', 0, 1, '2026-09-22 20:21:07', '2026-09-22 20:21:07', 30),
(40, '1', '', '1', '1', 0, 1, '2026-09-22 20:55:10', '2026-09-22 20:55:10', 32);

-- --------------------------------------------------------

--
-- Table structure for table `coupons`
--

CREATE TABLE `coupons` (
  `id` int(11) NOT NULL,
  `code` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `discount_type` enum('percentage','fixed') NOT NULL,
  `discount_value` decimal(10,2) NOT NULL,
  `min_order_amount` decimal(10,2) DEFAULT 0.00,
  `max_discount_amount` decimal(10,2) DEFAULT NULL,
  `usage_limit` int(11) DEFAULT NULL,
  `usage_count` int(11) DEFAULT 0,
  `valid_from` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `valid_until` timestamp NOT NULL DEFAULT '0000-00-00 00:00:00',
  `is_active` tinyint(1) DEFAULT 1,
  `applicable_categories` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`applicable_categories`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

CREATE TABLE `customers` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `branch_id` int(11) DEFAULT 1,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `loyalty_points` int(11) DEFAULT 0,
  `total_orders` int(11) DEFAULT 0,
  `total_spent` decimal(10,2) DEFAULT 0.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`id`, `user_id`, `branch_id`, `first_name`, `last_name`, `phone`, `profile_image`, `latitude`, `longitude`, `location`, `loyalty_points`, `total_orders`, `total_spent`, `created_at`, `updated_at`) VALUES
(12, 56, 27, 'Jusdee', 'Dood', '09618281745', NULL, 7.77605040, 122.58491630, ', Ipil, Zamboanga Peninsula', 513, 4, 514.98, '2026-09-22 19:08:38', '2026-09-22 20:06:30'),
(15, 69, 32, 'Jusde', 'Henz', '89616281745', NULL, 7.77604130, 122.58493080, ', Ipil, Zamboanga Peninsula', 104, 3, 105.78, '2026-09-22 20:54:17', '2026-09-22 21:33:11');

-- --------------------------------------------------------

--
-- Table structure for table `deliveries`
--

CREATE TABLE `deliveries` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `rider_id` int(11) NOT NULL,
  `status` enum('assigned','accepted','en_route_to_shop','at_shop','picked_up','en_route_to_customer','nearby','delivered') DEFAULT 'assigned',
  `pickup_latitude` decimal(10,8) DEFAULT NULL,
  `pickup_longitude` decimal(11,8) DEFAULT NULL,
  `delivery_latitude` decimal(10,8) DEFAULT NULL,
  `delivery_longitude` decimal(11,8) DEFAULT NULL,
  `distance_km` decimal(10,2) DEFAULT NULL,
  `estimated_arrival` timestamp NULL DEFAULT NULL,
  `actual_arrival` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `deliveries`
--

INSERT INTO `deliveries` (`id`, `order_id`, `rider_id`, `status`, `pickup_latitude`, `pickup_longitude`, `delivery_latitude`, `delivery_longitude`, `distance_km`, `estimated_arrival`, `actual_arrival`, `created_at`, `updated_at`) VALUES
(1, 46, 6, 'en_route_to_shop', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2026-09-22 21:09:49', '2026-09-22 21:45:55');

-- --------------------------------------------------------

--
-- Table structure for table `discounts`
--

CREATE TABLE `discounts` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `discount_type` enum('percentage','fixed','buy_one_get_one') NOT NULL,
  `discount_value` decimal(10,2) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `min_order_amount` decimal(10,2) DEFAULT 0.00,
  `valid_from` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `valid_until` timestamp NOT NULL DEFAULT '0000-00-00 00:00:00',
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `favorites`
--

CREATE TABLE `favorites` (
  `id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `gps_locations`
--

CREATE TABLE `gps_locations` (
  `id` int(11) NOT NULL,
  `rider_id` int(11) NOT NULL,
  `delivery_id` int(11) DEFAULT NULL,
  `latitude` decimal(10,8) NOT NULL,
  `longitude` decimal(11,8) NOT NULL,
  `accuracy` decimal(10,2) DEFAULT NULL,
  `speed` decimal(10,2) DEFAULT NULL,
  `heading` decimal(10,2) DEFAULT NULL,
  `recorded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `inventory`
--

CREATE TABLE `inventory` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `size` enum('small','medium','large') DEFAULT NULL,
  `quantity` int(11) DEFAULT 0,
  `low_stock_threshold` int(11) DEFAULT 10,
  `last_restocked` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `inventory`
--

INSERT INTO `inventory` (`id`, `product_id`, `size`, `quantity`, `low_stock_threshold`, `last_restocked`, `created_at`, `updated_at`) VALUES
(59, 49, 'medium', 12, 10, '2026-09-22 19:07:11', '2026-09-22 19:07:11', '2026-09-22 19:07:11'),
(60, 50, 'medium', 12, 10, '2026-09-22 20:21:19', '2026-09-22 20:21:19', '2026-09-22 20:21:19'),
(61, 51, 'medium', 12, 10, '2026-09-22 20:55:28', '2026-09-22 20:55:28', '2026-09-22 20:55:28'),
(62, 52, 'medium', 100, 10, '2026-09-22 21:27:55', '2026-09-22 21:27:55', '2026-09-22 21:27:55'),
(63, 53, 'medium', 11, 10, '2026-09-22 21:28:10', '2026-09-22 21:28:10', '2026-09-22 21:33:11'),
(64, 54, 'medium', 1, 10, '2026-10-14 19:57:45', '2026-10-14 19:57:45', '2026-10-14 19:57:45'),
(65, 55, 'medium', 1, 10, '2026-10-14 19:57:56', '2026-10-14 19:57:56', '2026-10-14 19:57:56');

-- --------------------------------------------------------

--
-- Table structure for table `loyalty_points`
--

CREATE TABLE `loyalty_points` (
  `id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `points` int(11) NOT NULL,
  `type` enum('earned','redeemed','expired','adjusted') NOT NULL,
  `description` text DEFAULT NULL,
  `order_id` int(11) DEFAULT NULL,
  `expiry_date` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `loyalty_points`
--

INSERT INTO `loyalty_points` (`id`, `customer_id`, `points`, `type`, `description`, `order_id`, `expiry_date`, `created_at`) VALUES
(40, 12, 108, 'earned', 'Order points', 41, NULL, '2026-09-22 19:10:43'),
(41, 12, 162, 'earned', 'Order points', 42, NULL, '2026-09-22 19:18:50'),
(42, 12, 135, 'earned', 'Order points', 43, NULL, '2026-09-22 19:52:43'),
(43, 12, 108, 'earned', 'Order points', 44, NULL, '2026-09-22 20:06:30'),
(44, 15, 18, 'earned', 'Order points', 45, NULL, '2026-09-22 20:58:14'),
(45, 15, 73, 'earned', 'Order points', 46, NULL, '2026-09-22 21:09:38'),
(46, 15, 13, 'earned', 'Order points', 50, NULL, '2026-09-22 21:33:11');

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `user_type` enum('customer','rider','cashier','admin') NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `type` enum('order','delivery','promotion','system','alert') DEFAULT 'system',
  `data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`data`)),
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `user_type`, `title`, `message`, `type`, `data`, `is_read`, `created_at`) VALUES
(42, 56, 'customer', 'Order Placed', 'Your order has been placed successfully', 'order', '{\"order_id\":\"41\",\"order_number\":\"ORD202609225620\"}', 0, '2026-09-22 19:10:43'),
(43, 56, 'customer', 'Order Placed', 'Your order has been placed successfully', 'order', '{\"order_id\":\"42\",\"order_number\":\"ORD202609223059\"}', 0, '2026-09-22 19:18:50'),
(44, 56, 'customer', 'Order Placed', 'Your order has been placed successfully', 'order', '{\"order_id\":\"43\",\"order_number\":\"ORD202609228941\"}', 0, '2026-09-22 19:52:43'),
(45, 56, 'customer', 'Order Placed', 'Your order has been placed successfully', 'order', '{\"order_id\":\"44\",\"order_number\":\"ORD202609223336\"}', 0, '2026-09-22 20:06:30'),
(46, 69, 'customer', 'Order Placed', 'Your order has been placed successfully', 'order', '{\"order_id\":\"45\",\"order_number\":\"ORD202609226314\"}', 0, '2026-09-22 20:58:14'),
(47, 69, 'customer', 'Order Placed', 'Your order has been placed successfully', 'order', '{\"order_id\":\"46\",\"order_number\":\"ORD202609229503\"}', 0, '2026-09-22 21:09:38'),
(48, 69, 'customer', 'Order Placed', 'Your order has been placed successfully', 'order', '{\"order_id\":\"50\",\"order_number\":\"ORD202609229552\"}', 0, '2026-09-22 21:33:11');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `order_number` varchar(50) NOT NULL,
  `reference_number` varchar(50) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `branch_id` int(11) DEFAULT 1,
  `rider_id` int(11) DEFAULT NULL,
  `cashier_id` int(11) DEFAULT NULL,
  `status` enum('pending','confirmed','preparing','ready','picked_up','on_the_way','delivered','cancelled') DEFAULT 'pending',
  `order_type` enum('delivery','pickup','walk_in') DEFAULT 'delivery',
  `subtotal` decimal(10,2) NOT NULL,
  `delivery_fee` decimal(10,2) DEFAULT 0.00,
  `tax` decimal(10,2) DEFAULT 0.00,
  `discount_amount` decimal(10,2) DEFAULT 0.00,
  `coupon_code` varchar(50) DEFAULT NULL,
  `total` decimal(10,2) NOT NULL,
  `payment_method` enum('cash','gcash','maya','card') DEFAULT 'cash',
  `payment_reference` varchar(100) DEFAULT NULL,
  `payment_proof_url` varchar(255) DEFAULT NULL,
  `payment_status` enum('pending','paid','failed','refunded') DEFAULT 'pending',
  `delivery_address` text DEFAULT NULL,
  `delivery_latitude` decimal(10,8) DEFAULT NULL,
  `delivery_longitude` decimal(11,8) DEFAULT NULL,
  `delivery_instructions` text DEFAULT NULL,
  `pickup_location` varchar(255) DEFAULT NULL,
  `pickup_code` varchar(20) DEFAULT NULL,
  `verification_code` varchar(20) DEFAULT NULL,
  `security_check` enum('pending','passed','failed') NOT NULL DEFAULT 'pending',
  `cashier_verification_status` enum('pending','verified') NOT NULL DEFAULT 'pending',
  `rider_verification_status` enum('pending','verified') NOT NULL DEFAULT 'pending',
  `estimated_delivery_time` timestamp NULL DEFAULT NULL,
  `actual_delivery_time` timestamp NULL DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `receipt_data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`receipt_data`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `order_number`, `reference_number`, `customer_id`, `branch_id`, `rider_id`, `cashier_id`, `status`, `order_type`, `subtotal`, `delivery_fee`, `tax`, `discount_amount`, `coupon_code`, `total`, `payment_method`, `payment_reference`, `payment_proof_url`, `payment_status`, `delivery_address`, `delivery_latitude`, `delivery_longitude`, `delivery_instructions`, `pickup_location`, `pickup_code`, `verification_code`, `security_check`, `cashier_verification_status`, `rider_verification_status`, `estimated_delivery_time`, `actual_delivery_time`, `notes`, `receipt_data`, `created_at`, `updated_at`) VALUES
(41, 'ORD202609225620', 'REF202609225989', 12, 27, NULL, NULL, 'pending', 'pickup', 96.80, 0.00, 11.62, 0.00, NULL, 108.42, 'cash', NULL, NULL, 'pending', NULL, NULL, NULL, '', 'Main Coffee Counter', 'Q5M694', 'B1LOUT', 'pending', 'pending', 'pending', NULL, NULL, '', '{\"reference_number\":\"REF202609225989\",\"verification_code\":\"B1LOUT\",\"pickup_code\":\"Q5M694\",\"payment_method\":\"cash\",\"order_type\":\"pickup\",\"amount\":108.42,\"created_at\":\"2026-09-22T21:10:43+02:00\"}', '2026-09-22 19:10:43', '2026-09-22 19:10:43'),
(42, 'ORD202609223059', 'REF202609227291', 12, 27, NULL, NULL, 'confirmed', 'pickup', 145.20, 0.00, 17.42, 0.00, NULL, 162.62, 'cash', NULL, NULL, 'pending', NULL, NULL, NULL, '', 'Main Coffee Counter', 'Y6WFV8', 'CVPNZH', 'pending', 'pending', 'pending', NULL, NULL, '', '{\"reference_number\":\"REF202609227291\",\"verification_code\":\"CVPNZH\",\"pickup_code\":\"Y6WFV8\",\"payment_method\":\"cash\",\"order_type\":\"pickup\",\"amount\":162.62,\"created_at\":\"2026-09-22T21:18:50+02:00\"}', '2026-09-22 19:18:50', '2026-09-22 21:13:20'),
(43, 'ORD202609228941', 'REF202609223688', 12, 27, NULL, NULL, 'pending', 'pickup', 121.00, 0.00, 14.52, 0.00, NULL, 135.52, 'cash', NULL, NULL, 'pending', NULL, NULL, NULL, '', 'Main Coffee Counter', 'HLDUNR', '3THR1O', 'pending', 'pending', 'pending', NULL, NULL, '', '{\"reference_number\":\"REF202609223688\",\"verification_code\":\"3THR1O\",\"pickup_code\":\"HLDUNR\",\"payment_method\":\"cash\",\"order_type\":\"pickup\",\"amount\":135.52,\"created_at\":\"2026-09-22T21:52:43+02:00\"}', '2026-09-22 19:52:43', '2026-09-22 19:52:43'),
(44, 'ORD202609223336', 'REF202609226970', 12, 27, NULL, NULL, 'ready', 'pickup', 96.80, 0.00, 11.62, 0.00, NULL, 108.42, 'cash', NULL, NULL, 'pending', NULL, NULL, NULL, '', 'Main Coffee Counter', 'UDB6HT', 'I65L2U', 'pending', 'pending', 'pending', NULL, NULL, '', '{\"reference_number\":\"REF202609226970\",\"verification_code\":\"I65L2U\",\"pickup_code\":\"UDB6HT\",\"payment_method\":\"cash\",\"order_type\":\"pickup\",\"amount\":108.42,\"created_at\":\"2026-09-22T22:06:30+02:00\"}', '2026-09-22 20:06:30', '2026-09-22 21:08:02'),
(45, 'ORD202609226314', 'REF202609227597', 15, 32, NULL, 14, 'ready', 'pickup', 16.80, 0.00, 2.02, 0.00, NULL, 18.82, 'cash', NULL, NULL, 'pending', NULL, NULL, NULL, '', 'Main Coffee Counter', 'KRE3H9', 'TEZDAV', 'pending', 'pending', 'pending', NULL, NULL, '', '{\"reference_number\":\"REF202609227597\",\"verification_code\":\"TEZDAV\",\"pickup_code\":\"KRE3H9\",\"payment_method\":\"cash\",\"order_type\":\"pickup\",\"amount\":18.82,\"created_at\":\"2026-09-22T22:58:14+02:00\"}', '2026-09-22 20:58:14', '2026-09-22 21:23:37'),
(46, 'ORD202609229503', 'REF202609225355', 15, 32, 6, NULL, 'preparing', 'delivery', 21.00, 50.00, 2.52, 0.00, NULL, 73.52, 'cash', NULL, NULL, 'pending', 'QHGM+PRR, Ipil, Zamboanga Peninsula, Philippines', 7.77605990, 122.58489890, '', 'Main Coffee Counter', 'AZNL8Y', 'NZ3BUK', 'pending', 'pending', 'pending', NULL, NULL, '', '{\"reference_number\":\"REF202609225355\",\"verification_code\":\"NZ3BUK\",\"pickup_code\":\"AZNL8Y\",\"payment_method\":\"cash\",\"order_type\":\"delivery\",\"amount\":73.52,\"created_at\":\"2026-09-22T23:09:38+02:00\"}', '2026-09-22 21:09:38', '2026-09-22 21:45:55'),
(50, 'ORD202609229552', 'REF202609229701', 15, 32, NULL, 14, 'delivered', 'pickup', 12.00, 0.00, 1.44, 0.00, NULL, 13.44, 'cash', NULL, NULL, 'pending', NULL, NULL, NULL, '', 'Main Coffee Counter', 'S4CHPK', 'H6IGE7', 'pending', 'pending', 'pending', NULL, NULL, '', '{\"reference_number\":\"REF202609229701\",\"verification_code\":\"H6IGE7\",\"pickup_code\":\"S4CHPK\",\"payment_method\":\"cash\",\"order_type\":\"pickup\",\"amount\":13.44,\"created_at\":\"2026-09-22T23:33:11+02:00\"}', '2026-09-22 21:33:11', '2026-09-22 21:37:23');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `size` enum('small','medium','large') DEFAULT 'medium',
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `product_name`, `size`, `quantity`, `price`, `subtotal`, `notes`, `created_at`) VALUES
(43, 41, 49, 'QWQW', 'small', 1, 96.80, 96.80, '', '2026-09-22 19:10:43'),
(44, 42, 49, 'QWQW', 'large', 1, 145.20, 145.20, '', '2026-09-22 19:18:50'),
(45, 43, 49, 'QWQW', 'medium', 1, 121.00, 121.00, '', '2026-09-22 19:52:43'),
(46, 44, 49, 'QWQW', 'small', 1, 96.80, 96.80, '', '2026-09-22 20:06:30'),
(47, 45, 51, '1', 'small', 1, 16.80, 16.80, '', '2026-09-22 20:58:14'),
(48, 46, 51, '1', 'medium', 1, 21.00, 21.00, '', '2026-09-22 21:09:38'),
(49, 50, 53, '12', 'medium', 1, 12.00, 12.00, '', '2026-09-22 21:33:11');

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `payment_method` enum('cash','gcash','maya','card') NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `transaction_id` varchar(255) DEFAULT NULL,
  `payment_gateway` varchar(50) DEFAULT NULL,
  `status` enum('pending','processing','completed','failed','refunded') DEFAULT 'pending',
  `payment_date` timestamp NULL DEFAULT NULL,
  `receipt_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payment_methods`
--

CREATE TABLE `payment_methods` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `type` enum('cash','gcash','maya','card') NOT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `config` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`config`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `payment_methods`
--

INSERT INTO `payment_methods` (`id`, `name`, `type`, `is_active`, `config`, `created_at`, `updated_at`) VALUES
(1, 'Cash on Delivery', 'cash', 1, NULL, '2026-09-15 17:05:30', '2026-09-15 17:05:30'),
(2, 'GCash', 'gcash', 1, NULL, '2026-09-15 17:05:30', '2026-09-15 17:05:30'),
(3, 'Maya', 'maya', 1, NULL, '2026-09-15 17:05:30', '2026-09-15 17:05:30'),
(4, 'Credit/Debit Card', 'card', 1, NULL, '2026-09-15 17:05:30', '2026-09-15 17:05:30');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `ingredients` text DEFAULT NULL,
  `calories` int(11) DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT 0,
  `is_best_seller` tinyint(1) DEFAULT 0,
  `is_3d_model` tinyint(1) DEFAULT 0,
  `model_file` varchar(255) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `branch_id` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `category_id`, `name`, `description`, `ingredients`, `calories`, `is_featured`, `is_best_seller`, `is_3d_model`, `model_file`, `sort_order`, `is_active`, `created_at`, `updated_at`, `branch_id`) VALUES
(49, 38, 'QWQW', 'QWQW', '', 0, 0, 0, 0, '', 0, 1, '2026-09-22 19:07:11', '2026-09-22 19:07:11', 27),
(50, 39, '2', '2', '', 0, 0, 0, 0, '', 0, 1, '2026-09-22 20:21:19', '2026-09-22 20:21:19', 30),
(51, 40, '1', '1', '', 0, 0, 0, 0, '', 0, 1, '2026-09-22 20:55:28', '2026-09-22 20:55:28', 32),
(52, 40, '121', '1', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 21:27:55', '2026-09-22 21:27:55', 32),
(53, 40, '12', '12', '', 0, 0, 0, 0, '', 0, 1, '2026-09-22 21:28:10', '2026-09-22 21:28:10', 32),
(54, 38, 'test', '1', '', 0, 0, 0, 0, '', 0, 0, '2026-10-14 19:57:45', '2026-10-14 19:57:45', 27),
(55, 38, '1', '1', '', 0, 0, 0, 0, '', 0, 1, '2026-10-14 19:57:56', '2026-10-14 19:57:56', 27);

-- --------------------------------------------------------

--
-- Table structure for table `product_images`
--

CREATE TABLE `product_images` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `is_primary` tinyint(1) DEFAULT 0,
  `sort_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_images`
--

INSERT INTO `product_images` (`id`, `product_id`, `image_url`, `is_primary`, `sort_order`, `created_at`) VALUES
(35, 49, '/ordertaker/backend/uploads/product_images/product_1790104023_4ce44532da0d.png', 1, 0, '2026-09-22 19:07:11'),
(36, 50, '/ordertaker/backend/uploads/product_images/product_1790108474_a5d09cbbd344.png', 1, 0, '2026-09-22 20:21:19'),
(37, 51, '/ordertaker/backend/uploads/product_images/product_1790110522_279ab62028d9.png', 1, 0, '2026-09-22 20:55:28'),
(38, 52, '/ordertaker/backend/uploads/product_images/product_1790112465_93f70c458df1.png', 1, 0, '2026-09-22 21:27:55'),
(39, 53, '/ordertaker/backend/uploads/product_images/product_1790112483_a0b94a7bfc7f.png', 1, 0, '2026-09-22 21:28:10');

-- --------------------------------------------------------

--
-- Table structure for table `product_sizes`
--

CREATE TABLE `product_sizes` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `size` enum('small','medium','large') NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `calories` int(11) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_sizes`
--

INSERT INTO `product_sizes` (`id`, `product_id`, `size`, `price`, `calories`, `is_active`) VALUES
(88, 49, 'small', 96.80, 0, 1),
(89, 49, 'medium', 121.00, 0, 1),
(90, 49, 'large', 145.20, 0, 1),
(91, 50, 'small', 16.80, 0, 1),
(92, 50, 'medium', 21.00, 0, 1),
(93, 50, 'large', 25.20, 0, 1),
(94, 51, 'small', 16.80, 0, 1),
(95, 51, 'medium', 21.00, 0, 1),
(96, 51, 'large', 25.20, 0, 1),
(97, 52, 'small', 18.40, 0, 1),
(98, 52, 'medium', 23.00, 0, 1),
(99, 52, 'large', 27.60, 0, 1),
(100, 53, 'small', 9.60, 0, 1),
(101, 53, 'medium', 12.00, 0, 1),
(102, 53, 'large', 14.40, 0, 1),
(103, 54, 'small', 9.60, 0, 1),
(104, 54, 'medium', 12.00, 0, 1),
(105, 54, 'large', 14.40, 0, 1),
(106, 55, 'small', 9.60, 0, 1),
(107, 55, 'medium', 12.00, 0, 1),
(108, 55, 'large', 14.40, 0, 1);

-- --------------------------------------------------------

--
-- Table structure for table `qr_orders`
--

CREATE TABLE `qr_orders` (
  `id` int(11) NOT NULL,
  `qr_code` varchar(255) NOT NULL,
  `table_number` varchar(20) DEFAULT NULL,
  `order_id` int(11) DEFAULT NULL,
  `status` enum('active','used','expired') DEFAULT 'active',
  `expires_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ratings`
--

CREATE TABLE `ratings` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `average_rating` decimal(3,2) DEFAULT 0.00,
  `total_reviews` int(11) DEFAULT 0,
  `one_star` int(11) DEFAULT 0,
  `two_star` int(11) DEFAULT 0,
  `three_star` int(11) DEFAULT 0,
  `four_star` int(11) DEFAULT 0,
  `five_star` int(11) DEFAULT 0,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `remote_access_sessions`
--

CREATE TABLE `remote_access_sessions` (
  `id` int(11) NOT NULL,
  `super_admin_id` int(11) NOT NULL,
  `branch_id` int(11) NOT NULL,
  `admin_id` int(11) NOT NULL,
  `admin_name` varchar(255) DEFAULT NULL,
  `branch_name` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `entered_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `exited_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `remote_access_sessions`
--

INSERT INTO `remote_access_sessions` (`id`, `super_admin_id`, `branch_id`, `admin_id`, `admin_name`, `branch_name`, `is_active`, `entered_at`, `exited_at`) VALUES
(19, 8, 32, 68, '123 123', 'sdad', 0, '2026-09-22 20:55:52', '2026-09-22 20:56:39'),
(20, 8, 32, 68, '123 123', 'sdad', 0, '2026-09-22 20:57:08', '2026-09-22 20:57:12'),
(21, 8, 31, 67, 'asdas asdas', '12312', 0, '2026-09-22 20:57:14', '2026-09-22 20:57:19'),
(22, 8, 32, 68, '123 123', 'sdad', 0, '2026-09-22 20:57:20', '2026-09-22 20:57:36'),
(23, 8, 32, 68, '123 123', 'sdad', 1, '2026-09-22 20:57:38', NULL),
(24, 8, 31, 67, 'asdas asdas', '12312', 0, '2026-09-22 22:02:50', '2026-09-22 22:02:53'),
(25, 8, 31, 67, 'asdas asdas', '12312', 0, '2026-10-14 18:59:45', '2026-10-14 18:59:52'),
(26, 8, 33, 74, 'dasd 121', '1221', 0, '2026-10-14 18:59:54', '2026-10-14 19:00:01');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `customer_id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `rating` int(1) NOT NULL,
  `comment` text DEFAULT NULL,
  `is_verified_purchase` tinyint(1) DEFAULT 1,
  `is_approved` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `riders`
--

CREATE TABLE `riders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `branch_id` int(11) DEFAULT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `resume_file` varchar(255) DEFAULT NULL,
  `resume_name` varchar(255) DEFAULT NULL,
  `vehicle_type` enum('motorcycle','bicycle','car') DEFAULT 'motorcycle',
  `vehicle_plate` varchar(20) DEFAULT NULL,
  `license_number` varchar(50) DEFAULT NULL,
  `is_online` tinyint(1) DEFAULT 0,
  `current_latitude` decimal(10,8) DEFAULT NULL,
  `current_longitude` decimal(11,8) DEFAULT NULL,
  `last_location_update` timestamp NULL DEFAULT NULL,
  `total_deliveries` int(11) DEFAULT 0,
  `total_earnings` decimal(10,2) DEFAULT 0.00,
  `rating` decimal(3,2) DEFAULT 5.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `riders`
--

INSERT INTO `riders` (`id`, `user_id`, `branch_id`, `first_name`, `last_name`, `phone`, `profile_image`, `resume_file`, `resume_name`, `vehicle_type`, `vehicle_plate`, `license_number`, `is_online`, `current_latitude`, `current_longitude`, `last_location_update`, `total_deliveries`, `total_earnings`, `rating`, `created_at`, `updated_at`) VALUES
(5, 70, 31, '12', '121', '121', NULL, NULL, NULL, 'motorcycle', NULL, NULL, 0, NULL, NULL, NULL, 0, 0.00, 5.00, '2026-09-22 20:56:33', '2026-09-22 20:56:33'),
(6, 73, 32, 'juan', 'tamad', '2121', NULL, NULL, NULL, 'motorcycle', NULL, NULL, 1, NULL, NULL, '2026-09-22 21:47:23', 0, 0.00, 5.00, '2026-09-22 21:06:27', '2026-09-22 21:47:23');

-- --------------------------------------------------------

--
-- Table structure for table `super_admins`
--

CREATE TABLE `super_admins` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `permissions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`permissions`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `super_admins`
--

INSERT INTO `super_admins` (`id`, `user_id`, `first_name`, `last_name`, `phone`, `profile_image`, `permissions`, `created_at`, `updated_at`) VALUES
(7, 8, 'Super', 'Admin', '+1234567891', NULL, '{\"all\":true,\"manage_admins\":true,\"view_logs\":true}', '2026-09-20 13:16:32', '2026-09-20 13:16:32');

-- --------------------------------------------------------

--
-- Table structure for table `system_settings`
--

CREATE TABLE `system_settings` (
  `id` int(11) NOT NULL,
  `setting_key` varchar(100) NOT NULL,
  `setting_value` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `system_settings`
--

INSERT INTO `system_settings` (`id`, `setting_key`, `setting_value`, `description`, `updated_at`) VALUES
(1, 'shop_name', 'COFFEE LANG', 'Name of the coffee shop', '2026-09-15 17:05:30'),
(2, 'shop_address', '123 Coffee Street, City', 'Physical address of the shop', '2026-09-15 17:05:30'),
(3, 'shop_phone', '+1234567890', 'Contact phone number', '2026-09-15 17:05:30'),
(4, 'shop_email', 'info@coffeelang.com', 'Contact email', '2026-09-15 17:05:30'),
(5, 'shop_latitude', '14.5995', 'Shop GPS latitude', '2026-09-15 17:05:30'),
(6, 'shop_longitude', '120.9842', 'Shop GPS longitude', '2026-09-15 17:05:30'),
(7, 'delivery_fee', '50.00', 'Default delivery fee', '2026-09-15 17:05:30'),
(8, 'tax_rate', '12.00', 'Tax rate percentage', '2026-09-15 17:05:30'),
(9, 'loyalty_points_per_peso', '1', 'Loyalty points earned per peso spent', '2026-09-15 17:05:30'),
(10, 'loyalty_redemption_rate', '100', 'Points needed for 1 peso discount', '2026-09-15 17:05:30'),
(11, 'order_notification_enabled', '1', 'Enable order notifications', '2026-09-15 17:05:30'),
(12, 'delivery_radius_km', '10', 'Maximum delivery radius in km', '2026-09-15 17:05:30');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('customer','rider','cashier','admin','super_admin') NOT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `status` enum('active','suspended','fired') NOT NULL DEFAULT 'active',
  `email_verified` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `role`, `is_active`, `status`, `email_verified`, `created_at`, `updated_at`) VALUES
(8, 'superadmin@coffeelang.com', '$2y$10$g9wGhBkCmSbcp2DZ653./eyCuYLvPE4RcfTFIovU.sxX2iQXx9SI.', 'super_admin', 1, 'active', 1, '2026-09-20 06:02:44', '2026-09-21 16:09:48'),
(55, 'jusde@admin.com', '$2y$10$OuGNxPTeUTldoRQFH.XXQeZ24vkqP3W/SQbMgcV8kVFr/6nNEKBna', 'admin', 1, 'active', 0, '2026-09-22 19:05:27', '2026-09-22 19:05:27'),
(56, 'jusdhenz@gmail.com', '$2y$10$V6HDkHhlaSmxk7ljKQeEfu9XS6nkUY2OhZWy9xP3HQ9iBMOBjoLOS', 'customer', 1, 'active', 0, '2026-09-22 19:08:38', '2026-09-22 19:08:38'),
(57, 'jusde@cashier@gmail.com', '$2y$10$1rzOSB07y3Cj6Hqnmhb6me4ViCZVnkuV7EHZTOmwkjKBgeJMHY8Ha', 'cashier', 0, 'fired', 0, '2026-09-22 19:09:24', '2026-09-22 19:10:02'),
(58, 'jusde1@cashier.com', '$2y$10$hWyJwrGSTnyhU2lAQtf8auYbqYeuwI/I1UeJgSbxGh0YOODaAplgm', 'cashier', 0, 'fired', 0, '2026-09-22 19:10:23', '2026-09-22 20:17:04'),
(59, 'jusde11@cashier.com', '$2y$10$wxu02kAn4TW8h8WOLmm6sOHLNBKu1kscrhjSvaD2/DpdnrxOSbVVK', 'cashier', 0, 'fired', 0, '2026-09-22 19:38:08', '2026-09-22 20:17:06'),
(67, 'q@g.com', '$2y$10$oAc37uyxCOGHkFIJeQNivOBel1nNXrL9kCTN0Wpvo21cqdmZFauzK', 'admin', 1, 'active', 0, '2026-09-22 20:52:09', '2026-09-22 20:52:09'),
(68, '123@g.com', '$2y$10$CNH9QJOYTYQH6E0SKexfDOoJzn4TBBozLvX5nTYaKL7uoxUij7jyy', 'admin', 1, 'active', 0, '2026-09-22 20:52:45', '2026-09-22 20:52:45'),
(69, 'jay@gmail.com', '$2y$10$tnwIgRiOARg979hLun6abuGLv1sleapRTDfeZEN.nhiNr2yM.EX.O', 'customer', 1, 'active', 0, '2026-09-22 20:54:17', '2026-09-22 20:54:17'),
(70, 'ASDAS@g.com', '$2y$10$JB/UZZZVsz6lN9Wbs.E9muRtHZhaWVDIR4ZC4zzthf.Bg8pFxTiba', 'rider', 1, 'active', 0, '2026-09-22 20:56:33', '2026-09-22 20:56:33'),
(71, '2@g.com', '$2y$10$OfrqjXxFM54HGhgo.6ADnefGCpsi90O9ZrtwVluuNWtBwrKs5ldNS', 'cashier', 0, 'suspended', 0, '2026-09-22 20:57:04', '2026-10-14 18:59:25'),
(72, 'jusd1e@gmail.com', '$2y$10$cZKi7j/QGP3nKLqPab/jl.oRrN5nLU0CAahFFZFtRWlhSis0t1a9K', 'cashier', 1, 'active', 0, '2026-09-22 21:00:15', '2026-09-22 21:00:15'),
(73, 'susuki@gmail.com', '$2y$10$zT83zw7whdnkmr1peZdAa.WWtcSetiQeRm00ArGlCuCHJHv9cFA1W', 'rider', 1, 'active', 0, '2026-09-22 21:06:27', '2026-09-22 21:06:27'),
(74, '34@gmail.com', '$2y$10$LWxAgvfNMmUdl8OhWUa1QeR4BQdTYxSNqgHB6xEZ73yjTbdMc8aoG', 'admin', 1, 'active', 0, '2026-09-22 22:07:18', '2026-09-22 22:07:18'),
(75, 'test1@email.com', '$2y$10$XZ8Z0h4St0sHf1CA.MdjYenANLH4jfVDmeuwLwugGC12/lxXzpB4S', 'cashier', 1, 'active', 0, '2026-10-14 20:10:43', '2026-10-14 20:10:43');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `user_type` (`user_type`),
  ADD KEY `action` (`action`),
  ADD KEY `created_at` (`created_at`);

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_id` (`user_id`);

--
-- Indexes for table `announcements`
--
ALTER TABLE `announcements`
  ADD PRIMARY KEY (`id`),
  ADD KEY `created_by` (`created_by`),
  ADD KEY `idx_branch_id` (`branch_id`),
  ADD KEY `idx_created_at` (`created_at`);

--
-- Indexes for table `branches`
--
ALTER TABLE `branches`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`);

--
-- Indexes for table `carts`
--
ALTER TABLE `carts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `customer_id` (`customer_id`),
  ADD KEY `session_id` (`session_id`);

--
-- Indexes for table `cart_items`
--
ALTER TABLE `cart_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `cart_id` (`cart_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `cashiers`
--
ALTER TABLE `cashiers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_id` (`user_id`),
  ADD UNIQUE KEY `employee_id` (`employee_id`),
  ADD KEY `branch_id` (`branch_id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `is_active` (`is_active`),
  ADD KEY `sort_order` (`sort_order`);

--
-- Indexes for table `coupons`
--
ALTER TABLE `coupons`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`),
  ADD KEY `is_active` (`is_active`),
  ADD KEY `valid_from` (`valid_from`),
  ADD KEY `valid_until` (`valid_until`);

--
-- Indexes for table `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_id` (`user_id`),
  ADD KEY `fk_customer_branch` (`branch_id`);

--
-- Indexes for table `deliveries`
--
ALTER TABLE `deliveries`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `order_id` (`order_id`),
  ADD KEY `rider_id` (`rider_id`),
  ADD KEY `status` (`status`);

--
-- Indexes for table `discounts`
--
ALTER TABLE `discounts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `is_active` (`is_active`);

--
-- Indexes for table `favorites`
--
ALTER TABLE `favorites`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `customer_product` (`customer_id`,`product_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `gps_locations`
--
ALTER TABLE `gps_locations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rider_id` (`rider_id`),
  ADD KEY `delivery_id` (`delivery_id`),
  ADD KEY `recorded_at` (`recorded_at`);

--
-- Indexes for table `inventory`
--
ALTER TABLE `inventory`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `product_size` (`product_id`,`size`);

--
-- Indexes for table `loyalty_points`
--
ALTER TABLE `loyalty_points`
  ADD PRIMARY KEY (`id`),
  ADD KEY `customer_id` (`customer_id`),
  ADD KEY `type` (`type`),
  ADD KEY `created_at` (`created_at`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `user_type` (`user_type`),
  ADD KEY `is_read` (`is_read`),
  ADD KEY `created_at` (`created_at`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `order_number` (`order_number`),
  ADD UNIQUE KEY `reference_number` (`reference_number`),
  ADD KEY `customer_id` (`customer_id`),
  ADD KEY `rider_id` (`rider_id`),
  ADD KEY `cashier_id` (`cashier_id`),
  ADD KEY `status` (`status`),
  ADD KEY `order_type` (`order_type`),
  ADD KEY `created_at` (`created_at`),
  ADD KEY `idx_orders_branch_id` (`branch_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `status` (`status`);

--
-- Indexes for table `payment_methods`
--
ALTER TABLE `payment_methods`
  ADD PRIMARY KEY (`id`),
  ADD KEY `is_active` (`is_active`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`),
  ADD KEY `is_featured` (`is_featured`),
  ADD KEY `is_best_seller` (`is_best_seller`),
  ADD KEY `is_active` (`is_active`);

--
-- Indexes for table `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `product_sizes`
--
ALTER TABLE `product_sizes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `qr_orders`
--
ALTER TABLE `qr_orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `qr_code` (`qr_code`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `status` (`status`);

--
-- Indexes for table `ratings`
--
ALTER TABLE `ratings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `product_id` (`product_id`);

--
-- Indexes for table `remote_access_sessions`
--
ALTER TABLE `remote_access_sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `super_admin_id` (`super_admin_id`),
  ADD KEY `admin_id` (`admin_id`),
  ADD KEY `idx_branch_id` (`branch_id`),
  ADD KEY `idx_is_active` (`is_active`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`),
  ADD KEY `customer_id` (`customer_id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `rating` (`rating`);

--
-- Indexes for table `riders`
--
ALTER TABLE `riders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_id` (`user_id`),
  ADD KEY `is_online` (`is_online`),
  ADD KEY `branch_id` (`branch_id`);

--
-- Indexes for table `super_admins`
--
ALTER TABLE `super_admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_id` (`user_id`);

--
-- Indexes for table `system_settings`
--
ALTER TABLE `system_settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `setting_key` (`setting_key`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `role` (`role`),
  ADD KEY `is_active` (`is_active`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activity_logs`
--
ALTER TABLE `activity_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=335;

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `announcements`
--
ALTER TABLE `announcements`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `branches`
--
ALTER TABLE `branches`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `carts`
--
ALTER TABLE `carts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `cart_items`
--
ALTER TABLE `cart_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `cashiers`
--
ALTER TABLE `cashiers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `coupons`
--
ALTER TABLE `coupons`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `deliveries`
--
ALTER TABLE `deliveries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `discounts`
--
ALTER TABLE `discounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `favorites`
--
ALTER TABLE `favorites`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `gps_locations`
--
ALTER TABLE `gps_locations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `inventory`
--
ALTER TABLE `inventory`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=66;

--
-- AUTO_INCREMENT for table `loyalty_points`
--
ALTER TABLE `loyalty_points`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=47;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=50;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `payment_methods`
--
ALTER TABLE `payment_methods`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT for table `product_images`
--
ALTER TABLE `product_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT for table `product_sizes`
--
ALTER TABLE `product_sizes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=109;

--
-- AUTO_INCREMENT for table `qr_orders`
--
ALTER TABLE `qr_orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `ratings`
--
ALTER TABLE `ratings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `remote_access_sessions`
--
ALTER TABLE `remote_access_sessions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `riders`
--
ALTER TABLE `riders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `super_admins`
--
ALTER TABLE `super_admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `system_settings`
--
ALTER TABLE `system_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=76;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD CONSTRAINT `fk_activity_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `admins`
--
ALTER TABLE `admins`
  ADD CONSTRAINT `fk_admin_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `announcements`
--
ALTER TABLE `announcements`
  ADD CONSTRAINT `announcements_ibfk_1` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `announcements_ibfk_2` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `carts`
--
ALTER TABLE `carts`
  ADD CONSTRAINT `fk_cart_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `fk_cart_item_cart` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_cart_item_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `cashiers`
--
ALTER TABLE `cashiers`
  ADD CONSTRAINT `fk_cashier_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_cashier_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `customers`
--
ALTER TABLE `customers`
  ADD CONSTRAINT `fk_customer_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_customer_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `deliveries`
--
ALTER TABLE `deliveries`
  ADD CONSTRAINT `fk_delivery_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_delivery_rider` FOREIGN KEY (`rider_id`) REFERENCES `riders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `discounts`
--
ALTER TABLE `discounts`
  ADD CONSTRAINT `fk_discount_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_discount_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `favorites`
--
ALTER TABLE `favorites`
  ADD CONSTRAINT `fk_favorite_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_favorite_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `gps_locations`
--
ALTER TABLE `gps_locations`
  ADD CONSTRAINT `fk_gps_delivery` FOREIGN KEY (`delivery_id`) REFERENCES `deliveries` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_gps_rider` FOREIGN KEY (`rider_id`) REFERENCES `riders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `inventory`
--
ALTER TABLE `inventory`
  ADD CONSTRAINT `fk_inventory_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `loyalty_points`
--
ALTER TABLE `loyalty_points`
  ADD CONSTRAINT `fk_loyalty_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `fk_notification_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_order_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_order_cashier` FOREIGN KEY (`cashier_id`) REFERENCES `cashiers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_order_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_order_rider` FOREIGN KEY (`rider_id`) REFERENCES `riders` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_orders_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `fk_order_item_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_order_item_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `fk_payment_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `fk_product_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `fk_image_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `product_sizes`
--
ALTER TABLE `product_sizes`
  ADD CONSTRAINT `fk_size_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `qr_orders`
--
ALTER TABLE `qr_orders`
  ADD CONSTRAINT `fk_qr_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `ratings`
--
ALTER TABLE `ratings`
  ADD CONSTRAINT `fk_rating_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `remote_access_sessions`
--
ALTER TABLE `remote_access_sessions`
  ADD CONSTRAINT `remote_access_sessions_ibfk_1` FOREIGN KEY (`super_admin_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `remote_access_sessions_ibfk_2` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `remote_access_sessions_ibfk_3` FOREIGN KEY (`admin_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `fk_review_customer` FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_review_order` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_review_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `riders`
--
ALTER TABLE `riders`
  ADD CONSTRAINT `fk_rider_branch` FOREIGN KEY (`branch_id`) REFERENCES `branches` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_rider_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `super_admins`
--
ALTER TABLE `super_admins`
  ADD CONSTRAINT `fk_super_admin_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
