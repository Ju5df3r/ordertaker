-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 22, 2026 at 07:58 PM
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
(194, 47, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 16:38:03'),
(195, 47, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 16:40:00'),
(196, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:16:59'),
(197, 45, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:17:19'),
(198, 47, 'cashier', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:19:12'),
(199, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:20:24'),
(200, 45, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:20:39'),
(201, NULL, 'customer', 'login', NULL, NULL, 'User logged in', '192.168.254.132', NULL, '2026-09-22 17:21:49'),
(202, 45, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:22:45'),
(203, 8, '', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:40:54'),
(204, 8, '', 'remote_access_exit', 'branch_remote_access', 26, 'Super Admin exited branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 17:50:56'),
(205, 8, '', 'remote_access_enter', 'branch_remote_access', 26, 'Super Admin accessed branch IPIL BRANCH (jusde henz).', '192.168.254.181', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36 OPR/135.0.0.0', '2026-09-22 17:50:59'),
(206, 45, 'admin', 'login', NULL, NULL, 'User logged in', '192.168.254.181', NULL, '2026-09-22 17:55:29');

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
(17, 45, 'jusde', 'henz', '', NULL, NULL, NULL, '{\"manage_products\":true,\"manage_categories\":true,\"manage_orders\":true}', '2026-09-22 12:36:02', '2026-09-22 12:36:02', 26);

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
(11, 'Low stock alert: 12 is running low at 1 units in this branch. Please restock soon.', 26, 8, '2026-09-22 14:53:47'),
(12, 'Low stock alert: matchaaaaa is running low at 10 units in this branch. Please restock soon.', 26, 8, '2026-09-22 15:15:35'),
(13, 'Low stock alert: matcha is running low at 10 units in this branch. Please restock soon.', 26, 8, '2026-09-22 15:16:20'),
(14, 'Low stock alert: matcha is running low at 10 units in this branch. Please restock soon.', 26, 8, '2026-09-22 15:20:19'),
(15, 'Low stock alert: 11 is running low at 1 units in this branch. Please restock soon.', 26, 45, '2026-09-22 17:26:13');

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
(26, 'IPIL BRANCH', 'IPIL-BRANCH', 'Villafuerte Street, Ipil, Zamboanga Sibugay, Philippines', '', 7.78267000, 122.58619100, 'Villafuerte Street, Ipil, Zamboanga Sibugay, Philippines', 1, '2026-09-22 12:36:02', '2026-09-22 12:36:02');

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
(6, 47, 26, 'jusdeee', 'henzz', '', NULL, NULL, NULL, 'CASH-JU47', 0, '2026-09-22 14:04:54', '2026-09-22 14:09:33'),
(7, 48, 26, 'jussdee', 'camay', 'adsas', NULL, NULL, NULL, 'CASH-JU48', 0, '2026-09-22 14:09:17', '2026-09-22 14:09:31');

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
(20, '', '', NULL, NULL, NULL, 0, '2026-09-18 15:47:56', '2026-09-21 18:48:08', 16),
(25, '1', '1', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9BWsHzKWXY3orjOriG-fEK5zNHO5nvvAX-j72BuCXGg&s=10', '1', 0, 0, '2026-09-18 16:47:02', '2026-09-21 18:48:08', 16),
(26, 'A', 'A', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9BWsHzKWXY3orjOriG-fEK5zNHO5nvvAX-j72BuCXGg&s=10', '☕', 0, 0, '2026-09-18 16:47:10', '2026-09-21 18:48:08', 16),
(27, '11', '11', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAbwAAAIyCAYAAACw4n/qAAAQAElEQVR4Aez9abAlyXUeCH6fe8S9972XWZm1ovZ9ycpakFmJqkJVoYACiVUEILLbSm0ktVA91miT2igTZWr1SGwbpH5oM8nUY+zpGcOYzXDM+kePlWbU0ybr1rT12FAy0UbLkBJBEhAJgACxA7WgltzeuzfCvb/P4/p99718Vaglq3K7XvHFcT9+/', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAbwAAAIyCAYAAACw4n/qAAAQAElEQVR4Aez9abAlyXUeCH6fe8S9972XWZm1ovZ9ycpakFmJqkJVoYACiVUEILLbSm0ktVA91miT2igTZWr1SGwbpH5oM8nUY+zpGcOYzXDM+kePlWbU0ybr1rT12FAy0UbLkBJBEhAJgACxA7WgltzeuzfCvb/P4/p99718Vaglq3K7XvHFcT9+/', 0, 0, '2026-09-19 08:33:45', '2026-09-21 18:48:08', 16),
(28, '1', '1', '', '', 0, 0, '2026-09-19 08:33:52', '2026-09-21 18:48:08', 16),
(29, '1', '1', '', '', 0, 1, '2026-09-20 08:45:34', '2026-09-21 18:48:08', 16),
(30, 'PAMAHAW', 'PANG BUNTAG', '', '', 0, 1, '2026-09-21 16:32:05', '2026-09-21 16:32:05', 16),
(31, 'Coffee', '', '', '', 0, 1, '2026-09-22 14:37:43', '2026-09-22 14:37:43', 26),
(32, 'Iced Coffee', '', '', '', 0, 1, '2026-09-22 14:37:48', '2026-09-22 14:37:48', 26),
(33, 'Non-Coffee', '', '', '', 0, 1, '2026-09-22 14:37:53', '2026-09-22 14:37:53', 26),
(34, 'Refreshers & Drinks', '', '', '', 0, 1, '2026-09-22 14:38:00', '2026-09-22 14:38:00', 26),
(35, 'Pastries', '', '', '', 0, 1, '2026-09-22 14:38:06', '2026-09-22 14:38:06', 26),
(36, 'Cakes & Desserts', '', '', '', 0, 1, '2026-09-22 14:38:12', '2026-09-22 14:38:12', 26),
(37, 'Food', '', '', '', 0, 1, '2026-09-22 14:38:18', '2026-09-22 14:38:18', 26);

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
(39, 32, 'medium', 1000, 10, '2026-09-21 17:12:12', '2026-09-21 17:12:12', '2026-09-21 17:12:12'),
(43, 33, 'medium', 8, 10, '2026-09-21 18:20:17', '2026-09-21 18:20:17', '2026-09-21 18:20:17'),
(44, 34, 'medium', 12, 10, '2026-09-21 18:23:08', '2026-09-21 18:23:08', '2026-09-21 18:23:08'),
(45, 35, 'medium', 100, 10, '2026-09-21 18:54:16', '2026-09-21 18:54:16', '2026-09-21 18:54:16'),
(46, 37, 'medium', 1, 10, '2026-09-22 14:53:47', '2026-09-22 14:53:47', '2026-09-22 14:53:47'),
(47, 38, 'medium', 10, 10, '2026-09-22 15:15:35', '2026-09-22 15:15:35', '2026-09-22 15:15:35'),
(49, 39, 'medium', 10, 10, '2026-09-22 15:20:19', '2026-09-22 15:20:19', '2026-09-22 15:20:19'),
(50, 40, 'medium', 12, 10, '2026-09-22 15:20:39', '2026-09-22 15:20:39', '2026-09-22 15:20:39'),
(51, 41, 'medium', 12, 10, '2026-09-22 15:20:51', '2026-09-22 15:20:51', '2026-09-22 15:20:51'),
(52, 42, 'medium', 12, 10, '2026-09-22 17:17:40', '2026-09-22 17:17:40', '2026-09-22 17:17:40'),
(53, 43, 'medium', 12, 10, '2026-09-22 17:17:58', '2026-09-22 17:17:58', '2026-09-22 17:17:58'),
(54, 44, 'medium', 1, 10, '2026-09-22 17:26:13', '2026-09-22 17:26:13', '2026-09-22 17:26:13'),
(55, 45, 'medium', 122, 10, '2026-09-22 17:27:13', '2026-09-22 17:27:13', '2026-09-22 17:27:13'),
(56, 46, 'medium', 21, 10, '2026-09-22 17:50:21', '2026-09-22 17:50:21', '2026-09-22 17:50:21'),
(57, 47, 'medium', 12, 10, '2026-09-22 17:56:18', '2026-09-22 17:56:18', '2026-09-22 17:56:18');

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
(32, 30, '1', '1', '', 0, 0, 0, 0, '', 0, 1, '2026-09-21 16:33:17', '2026-09-21 16:33:17', 16),
(33, 30, 'TEST 3D', 'AD', '', 0, 0, 0, 1, 'premium_3d_coffee_cup.stl', 0, 1, '2026-09-21 17:22:35', '2026-09-21 17:22:35', 16),
(34, 30, '12', '12', '', 0, 0, 0, 0, '', 0, 1, '2026-09-21 18:23:08', '2026-09-21 18:23:08', 16),
(35, 30, 'das', 'asd', '', 0, 0, 0, 0, '', 0, 1, '2026-09-21 18:54:16', '2026-09-21 18:54:16', 16),
(36, 31, 'tasty', '1', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 14:53:27', '2026-09-22 14:53:27', 26),
(37, 31, '12', '132', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 14:53:47', '2026-09-22 14:53:58', 26),
(38, 31, 'matchaaaaa', '121', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 15:15:35', '2026-09-22 15:15:35', 26),
(39, 31, 'matcha', 'New product created from admin dashboard.', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 15:16:03', '2026-09-22 15:20:26', 26),
(40, 31, '1', '1', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 15:20:39', '2026-09-22 15:20:39', 26),
(41, 31, '12', '12', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 15:20:51', '2026-09-22 17:20:47', 26),
(42, 33, 'testeron', 'aadsdsa', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 17:17:40', '2026-09-22 17:17:40', 26),
(43, 32, 'testerom', 'sdeas', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 17:17:58', '2026-09-22 17:26:03', 26),
(44, 31, '11', '11', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 17:26:13', '2026-09-22 17:55:42', 26),
(45, 32, '1', '1', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 17:27:13', '2026-09-22 17:55:40', 26),
(46, 33, '1', 'as', '', 0, 0, 0, 0, '', 0, 0, '2026-09-22 17:50:21', '2026-09-22 17:55:38', 26),
(47, 31, 'az', 'asd', '', 0, 0, 0, 0, '', 0, 1, '2026-09-22 17:56:18', '2026-09-22 17:56:18', 26);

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
(20, 32, 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder', 1, 0, '2026-09-21 16:33:17'),
(21, 33, 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder', 1, 0, '2026-09-21 17:22:35'),
(22, 34, 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder', 1, 0, '2026-09-21 18:23:08'),
(23, 35, 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder', 1, 0, '2026-09-21 18:54:16'),
(24, 38, 'blob:http://localhost:3001/f2e467e0-99e7-4819-a3e7-cd0a873de0ec', 1, 0, '2026-09-22 15:15:35'),
(25, 39, 'blob:http://localhost:3001/a1e63b4d-d4b2-4ae2-a423-3ebb7f81abcb', 1, 0, '2026-09-22 15:16:03'),
(26, 40, 'blob:http://localhost:3001/fc78591f-ae75-4c42-b6b4-6e4d7b320b29', 1, 0, '2026-09-22 15:20:39'),
(27, 41, 'blob:http://localhost:3001/687769bf-67fa-4f5f-a2e1-302d86a54375', 1, 0, '2026-09-22 15:20:51'),
(28, 42, 'blob:http://localhost:3001/ded14ccf-4d22-406a-9bc8-0096feca1404', 1, 0, '2026-09-22 17:17:40'),
(29, 43, 'blob:http://localhost:3001/88d9c4e4-bd28-4e4f-aefa-1ec86712d191', 1, 0, '2026-09-22 17:17:58'),
(30, 44, 'blob:http://localhost:3001/957d2b9c-178e-42f8-b2cf-b3a4a0da4e03', 1, 0, '2026-09-22 17:26:13'),
(31, 45, 'blob:http://localhost:3001/18c82661-b7de-4520-8984-29e24fe1f29b', 1, 0, '2026-09-22 17:27:13'),
(32, 46, 'blob:http://localhost:3001/96f72cb6-0803-4a4f-bdea-6dbe4b0cb506', 1, 0, '2026-09-22 17:50:21'),
(33, 47, 'blob:http://localhost:3001/632cbf75-492f-4748-bf00-cda41440d69c', 1, 0, '2026-09-22 17:56:18');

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
(40, 32, 'medium', 1.00, 0, 1),
(44, 33, 'medium', 12.00, 0, 1),
(45, 34, 'medium', 12.00, 0, 1),
(46, 35, 'small', 48.02, 0, 1),
(47, 35, 'medium', 60.02, 0, 1),
(48, 35, 'large', 72.02, 0, 1),
(49, 36, 'small', 43.00, 0, 1),
(50, 37, 'small', 40.00, 0, 1),
(51, 37, 'medium', 50.00, 0, 1),
(52, 37, 'large', 60.00, 0, 1),
(53, 38, 'small', 40.00, 0, 1),
(54, 38, 'medium', 50.00, 0, 1),
(55, 38, 'large', 60.00, 0, 1),
(60, 39, 'medium', 18.40, 0, 1),
(61, 40, 'small', 9.60, 0, 1),
(62, 40, 'medium', 12.00, 0, 1),
(63, 40, 'large', 14.40, 0, 1),
(64, 41, 'small', 96.80, 0, 1),
(65, 41, 'medium', 121.00, 0, 1),
(66, 41, 'large', 145.20, 0, 1),
(67, 42, 'small', 9.60, 0, 1),
(68, 42, 'medium', 12.00, 0, 1),
(69, 42, 'large', 14.40, 0, 1),
(70, 43, 'small', 9.60, 0, 1),
(71, 43, 'medium', 12.00, 0, 1),
(72, 43, 'large', 14.40, 0, 1),
(73, 44, 'small', 8.80, 0, 1),
(74, 44, 'medium', 11.00, 0, 1),
(75, 44, 'large', 13.20, 0, 1),
(76, 45, 'small', 9.60, 0, 1),
(77, 45, 'medium', 12.00, 0, 1),
(78, 45, 'large', 14.40, 0, 1),
(79, 46, 'small', 18.40, 0, 1),
(80, 46, 'medium', 23.00, 0, 1),
(81, 46, 'large', 27.60, 0, 1),
(82, 47, 'small', 9.60, 0, 1),
(83, 47, 'medium', 12.00, 0, 1),
(84, 47, 'large', 14.40, 0, 1);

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
(3, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 12:55:45', '2026-09-22 13:33:29'),
(4, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 13:50:15', '2026-09-22 13:50:20'),
(5, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 13:50:50', '2026-09-22 13:56:16'),
(6, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 13:57:33', '2026-09-22 13:57:37'),
(7, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 14:04:32', '2026-09-22 14:05:00'),
(8, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 14:08:45', '2026-09-22 14:09:23'),
(9, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 14:09:36', '2026-09-22 14:22:36'),
(10, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 14:22:57', '2026-09-22 15:21:01'),
(11, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 0, '2026-09-22 16:36:06', '2026-09-22 16:37:29'),
(12, 8, 26, 45, 'jusde henz', 'IPIL BRANCH', 1, '2026-09-22 17:50:59', NULL);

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
(4, 46, 26, 'rider', 'rider', '121212', NULL, '/ordertaker/backend/uploads/resumes/resume_46_1790085835.pdf', 'Jusde Resume.pdf', 'motorcycle', NULL, NULL, 0, NULL, NULL, NULL, 0, 0.00, 5.00, '2026-09-22 13:33:22', '2026-09-22 14:03:55');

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
(45, 'jusde@admin.com', '$2y$10$oNwXO/Ue5DOyttuQrBH1puJksuJOMRbjlSM7mMy6cGsDNY94lW.gu', 'admin', 1, 'active', 0, '2026-09-22 12:36:02', '2026-09-22 12:36:02'),
(46, 'rider1@gmail.com', '$2y$10$P5ooZ4mGL8QvIu96gUn/Se7/GbYzEq0kw0.jI5mNsYxTDIOxbBsLO', 'rider', 1, 'active', 0, '2026-09-22 13:33:22', '2026-09-22 14:31:46'),
(47, 'jusde@cashier.com', '$2y$10$UdxFY1nDzmg4AKlXGSQrKuKxFkdRurrgILeOxvBcbT7.vFQ7N7.VK', 'cashier', 1, 'active', 0, '2026-09-22 14:04:54', '2026-09-22 16:37:53'),
(48, 'jussdee@gmail.com', '$2y$10$ebZoXkBhcoY2UTaa3qjpBO9qwT2z6c6/SsRo47UjFkVzMEAEZSHvO', 'cashier', 0, 'fired', 0, '2026-09-22 14:09:17', '2026-09-22 14:09:31');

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
  ADD KEY `fk_order_branch` (`branch_id`);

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=207;

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `announcements`
--
ALTER TABLE `announcements`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `branches`
--
ALTER TABLE `branches`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=38;

--
-- AUTO_INCREMENT for table `coupons`
--
ALTER TABLE `coupons`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `deliveries`
--
ALTER TABLE `deliveries`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=58;

--
-- AUTO_INCREMENT for table `loyalty_points`
--
ALTER TABLE `loyalty_points`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=48;

--
-- AUTO_INCREMENT for table `product_images`
--
ALTER TABLE `product_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `product_sizes`
--
ALTER TABLE `product_sizes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=85;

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `riders`
--
ALTER TABLE `riders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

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
  ADD CONSTRAINT `fk_order_rider` FOREIGN KEY (`rider_id`) REFERENCES `riders` (`id`) ON DELETE SET NULL;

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
