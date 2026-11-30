-- ========================================================
-- Base de Datos Oficial: Plásticos JalMex (Catálogo Digital)
-- Compatible con MySQL 5.7+ / MySQL 8.0+ / MariaDB 10.3+
-- Generado para importación directa en Hostinger phpMyAdmin (hPanel)
-- ========================================================

SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
START TRANSACTION;
SET time_zone = '+00:00';

DROP TABLE IF EXISTS `roles`;
CREATE TABLE `roles` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `roles_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `roles` (`id`, `name`, `slug`, `description`, `created_at`, `updated_at`) VALUES (1, 'Superadministrador', 'super_admin', 'Acceso total y control supremo del catálogo, usuarios, configuraciones y auditoría.', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `roles` (`id`, `name`, `slug`, `description`, `created_at`, `updated_at`) VALUES (2, 'Administrador', 'admin', 'Gestión operativa del catálogo: productos, categorías, imágenes y dashboard.', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `roles` (`id`, `name`, `slug`, `description`, `created_at`, `updated_at`) VALUES (3, 'Editor', 'editor', 'Captura y actualización de fichas de envases, atributos técnicos y fotos.', '2026-11-30 00:36:05', '2026-11-30 00:36:05');

DROP TABLE IF EXISTS `permissions`;
CREATE TABLE `permissions` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `module` varchar(60) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `permissions_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (1, 'Ver Dashboard', 'dashboard.view', 'dashboard', 'Acceso a las métricas e indicadores del dashboard', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (2, 'Ver Productos', 'products.view', 'products', 'Listar y consultar productos', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (3, 'Crear Productos', 'products.create', 'products', 'Crear nuevos envases en el catálogo', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (4, 'Editar Productos', 'products.update', 'products', 'Modificar especificaciones y datos del producto', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (5, 'Eliminar Productos', 'products.delete', 'products', 'Eliminar envases del catálogo', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (6, 'Publicar Productos', 'products.publish', 'products', 'Cambiar estado de borrador a publicado', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (7, 'Subir Imágenes', 'images.upload', 'images', 'Cargar y ordenar fotografías de la galería', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (8, 'Eliminar Imágenes', 'images.delete', 'images', 'Eliminar fotografías de productos', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (9, 'Ver Categorías', 'categories.view', 'categories', 'Consultar categorías y subcategorías', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (10, 'Crear Categorías', 'categories.create', 'categories', 'Dar de alta nuevas familias o subfamilias', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (11, 'Editar Categorías', 'categories.update', 'categories', 'Modificar nombres, slugs e imágenes de categorías', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (12, 'Eliminar Categorías', 'categories.delete', 'categories', 'Eliminar categorías vacías', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (13, 'Ver Usuarios', 'users.view', 'users', 'Consultar lista de usuarios administrativos', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (14, 'Crear Usuarios', 'users.create', 'users', 'Dar de alta nuevos usuarios con rol', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (15, 'Editar Usuarios', 'users.update', 'users', 'Modificar datos de usuario y restablecer contraseñas', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (16, 'Suspender Usuarios', 'users.deactivate', 'users', 'Activar o desactivar accesos', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (17, 'Eliminar Usuarios', 'users.delete', 'users', 'Eliminar cuentas de usuario no críticas', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (18, 'Ver Roles', 'roles.view', 'roles', 'Consultar roles y permisos asignados', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (19, 'Administrar Roles', 'roles.manage', 'roles', 'Modificar asignación de permisos por rol', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (20, 'Ver Configuración', 'settings.view', 'settings', 'Consultar datos comerciales y WhatsApp', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (21, 'Editar Configuración', 'settings.update', 'settings', 'Actualizar número de WhatsApp y datos generales', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `permissions` (`id`, `name`, `slug`, `module`, `description`, `created_at`, `updated_at`) VALUES (22, 'Ver Auditoría', 'activity.view', 'activity', 'Consultar historial inmutable de actividad', '2026-11-30 00:36:05', '2026-11-30 00:36:05');

DROP TABLE IF EXISTS `role_permissions`;
CREATE TABLE `role_permissions` (
  `role_id` bigint(20) unsigned NOT NULL,
  `permission_id` bigint(20) unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`role_id`,`permission_id`),
  KEY `role_permissions_permission_id_foreign` (`permission_id`),
  CONSTRAINT `role_permissions_permission_id_foreign` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE,
  CONSTRAINT `role_permissions_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 1, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 2, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 3, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 4, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 5, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 6, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 7, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 8, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 9, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 10, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 11, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 12, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 13, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 14, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 15, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 16, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 17, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 18, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 19, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 20, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 21, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (1, 22, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 10, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 12, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 11, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 9, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 1, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 8, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 7, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 3, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 5, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 6, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 4, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (2, 2, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (3, 9, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (3, 1, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (3, 7, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (3, 3, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (3, 4, NULL, NULL);
INSERT INTO `role_permissions` (`role_id`, `permission_id`, `created_at`, `updated_at`) VALUES (3, 2, NULL, NULL);

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `role_id` bigint(20) unsigned DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `last_login_at` timestamp NULL DEFAULT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`),
  KEY `users_role_id_foreign` (`role_id`),
  CONSTRAINT `users_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `users` (`id`, `role_id`, `name`, `email`, `email_verified_at`, `password`, `is_active`, `last_login_at`, `remember_token`, `created_at`, `updated_at`) VALUES (1, 1, 'Roman Administrador', 'admin@plasticosjalmex.com', NULL, '$2y$12$t.gDGOX/ylK7s9EXt8eCh.sFiLYarizFJ41JV.X0ciA1Oha59yeVW', 1, NULL, NULL, '2026-11-30 00:36:16', '2026-11-30 00:36:16');

DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `parent_id` bigint(20) unsigned DEFAULT NULL,
  `name` varchar(120) NOT NULL,
  `slug` varchar(140) NOT NULL,
  `description` text DEFAULT NULL,
  `image_path` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `order` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `categories_slug_unique` (`slug`),
  KEY `categories_parent_id_foreign` (`parent_id`),
  CONSTRAINT `categories_parent_id_foreign` FOREIGN KEY (`parent_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (1, NULL, 'Botellas', 'botellas', 'Botellas plásticas para cosmética, bebidas, fármacos y limpieza.', 'categories/botellas.jpg', 1, 1, 1, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (2, 1, 'Botellas PET Cristal', 'botellas-pet-cristal', 'Botellas de alta transparencia en resina PET', NULL, 1, 0, 0, '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (3, 1, 'Botellas PEAD Industriales', 'botellas-pead-industriales', 'Polietileno de alta densidad opaco y resistente', NULL, 1, 0, 0, '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (4, NULL, 'Tapas', 'tapas', 'Tapas de rosca, liners de inducción, tapas flip-top y de seguridad.', 'categories/tapas.jpg', 1, 1, 2, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (5, 4, 'Tapas Inviolables', 'tapas-inviolables', 'Con cinturón de seguridad desprendible', NULL, 1, 0, 0, '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (6, 4, 'Tapas Flip-Top', 'tapas-flip-top', 'Dispensadoras de apertura rápida', NULL, 1, 0, 0, '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (7, NULL, 'Bombas', 'bombas', 'Bombas dosificadoras de loción, jabón líquido y gel.', 'categories/bombas.jpg', 1, 1, 3, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (8, NULL, 'Tarros cosméticos', 'tarros-cosmeticos', 'Tarros de boca ancha con liner y contratapa para cremas y geles.', 'categories/tarros-cosmeticos.jpg', 1, 1, 4, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (9, NULL, 'Pistolas atomizadoras', 'pistolas-atomizadoras', 'Gatillos pulverizadores de uso rudo y doméstico.', 'categories/pistolas-atomizadoras.jpg', 1, 1, 5, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (10, NULL, 'Airless', 'airless', 'Sistemas de dispensación al vacío para cosmética de alta gama.', 'categories/airless.jpg', 1, 1, 6, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (11, NULL, 'Pastilleros', 'pastilleros', 'Frascos cilíndricos con tapa estriada para cápsulas y tabletas.', 'categories/pastilleros.jpg', 1, 1, 7, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (12, NULL, 'Goteros', 'goteros', 'Frascos ámbar y cristalinos con pipeta de vidrio o bulbo dosificador.', 'categories/goteros.jpg', 1, 1, 8, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (13, NULL, 'Vitroleros', 'vitroleros', 'Contenedores de gran capacidad para polvos y granel.', 'categories/vitroleros.jpg', 1, 1, 9, '2026-11-30 00:36:05', '2026-11-30 01:38:29');
INSERT INTO `categories` (`id`, `parent_id`, `name`, `slug`, `description`, `image_path`, `is_active`, `is_featured`, `order`, `created_at`, `updated_at`) VALUES (14, NULL, 'Bolsas', 'bolsas', 'Bolsas plásticas de alta y baja densidad para empaque.', 'categories/bolsas.jpg', 1, 1, 10, '2026-11-30 00:36:05', '2026-11-30 01:38:29');

DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `category_id` bigint(20) unsigned NOT NULL,
  `subcategory_id` bigint(20) unsigned DEFAULT NULL,
  `sku` varchar(60) NOT NULL,
  `name` varchar(180) NOT NULL,
  `slug` varchar(200) NOT NULL,
  `short_description` varchar(300) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `material_type` varchar(60) DEFAULT NULL,
  `capacity_volume` varchar(60) DEFAULT NULL,
  `neck_finish` varchar(60) DEFAULT NULL,
  `is_featured` tinyint(1) NOT NULL DEFAULT 0,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `order` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `products_slug_unique` (`slug`),
  UNIQUE KEY `products_sku_unique` (`sku`),
  KEY `products_category_id_foreign` (`category_id`),
  KEY `products_subcategory_id_foreign` (`subcategory_id`),
  CONSTRAINT `products_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`),
  CONSTRAINT `products_subcategory_id_foreign` FOREIGN KEY (`subcategory_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `products` (`id`, `category_id`, `subcategory_id`, `sku`, `name`, `slug`, `short_description`, `description`, `material_type`, `capacity_volume`, `neck_finish`, `is_featured`, `is_active`, `order`, `created_at`, `updated_at`) VALUES (1, 1, NULL, 'BOT-120-R38', 'Botella PET 120 ml Boca R-38', 'botella-pet-120-ml-boca-r-38-bot-120-r38', 'Envase cilíndrico en PET cristal con boca ancha de 38 mm.', 'Botella de polietileno tereftalato (PET) de 120 ml de capacidad nominal. Excelente transparencia y brillo, compatible con gran variedad de tapas y liners para sector farmacéutico, alimentario y cosmético.', 'PET Cristal', '120 ml', 'R-38', 1, 1, 1, '2026-11-30 01:08:18', '2026-11-30 01:08:18');
INSERT INTO `products` (`id`, `category_id`, `subcategory_id`, `sku`, `name`, `slug`, `short_description`, `description`, `material_type`, `capacity_volume`, `neck_finish`, `is_featured`, `is_active`, `order`, `created_at`, `updated_at`) VALUES (2, 1, NULL, 'BOT-250-R28', 'Botella PET 250 ml Boca R-28', 'botella-pet-250-ml-boca-r-28-bot-250-r28', 'Botella cilíndrica de alta versatilidad con rosca estándar 28/410.', 'Envase plástico PET de 250 ml diseñado para productos de cuidado personal, sanitizantes y líquidos densos. Rosca 28/410 compatible con bombas locioneras, atomizadores o tapas flip-top.', 'PET', '250 ml', 'R-28/410', 1, 1, 2, '2026-11-30 01:08:18', '2026-11-30 01:08:18');
INSERT INTO `products` (`id`, `category_id`, `subcategory_id`, `sku`, `name`, `slug`, `short_description`, `description`, `material_type`, `capacity_volume`, `neck_finish`, `is_featured`, `is_active`, `order`, `created_at`, `updated_at`) VALUES (3, 8, NULL, 'TAR-060-R70', 'Tarro cosmético 60 g Boca R-70', 'tarro-cosmetico-60-g-boca-r-70-tar-060-r70', 'Tarro de polipropileno de doble pared para cremas y ungüentos.', 'Tarro plástico de polipropileno (PP) de 60 gramos con contratapa selladora y tapa de rosca estriada R-70. Diseñado especialmente para cremas faciales, mascarillas y pomadas farmacéuticas.', 'Polipropileno (PP)', '60 g / 2 oz', 'R-70', 1, 1, 3, '2026-11-30 01:08:18', '2026-11-30 01:08:18');
INSERT INTO `products` (`id`, `category_id`, `subcategory_id`, `sku`, `name`, `slug`, `short_description`, `description`, `material_type`, `capacity_volume`, `neck_finish`, `is_featured`, `is_active`, `order`, `created_at`, `updated_at`) VALUES (4, 12, NULL, 'GOT-030-R18', 'Gotero ámbar 30 ml Boca R-18', 'gotero-ambar-30-ml-boca-r-18-got-030-r18', 'Frasco con protección UV para esencias, sueros y tinturas.', 'Envase color ámbar con protección contra rayos ultravioleta de 30 ml con rosca R-18. Compatible con pipetas de bulbo de hule o silicón y tapas inviolables para dosificación gota a gota.', 'PET Ámbar UV / Vidrio Tipo III', '30 ml / 1 oz', 'R-18/410', 1, 1, 4, '2026-11-30 01:08:18', '2026-11-30 01:08:18');
INSERT INTO `products` (`id`, `category_id`, `subcategory_id`, `sku`, `name`, `slug`, `short_description`, `description`, `material_type`, `capacity_volume`, `neck_finish`, `is_featured`, `is_active`, `order`, `created_at`, `updated_at`) VALUES (5, 7, NULL, 'BOM-28410', 'Bomba dosificadora 28/410', 'bomba-dosificadora-28410-bom-28410', 'Bomba locionera con seguro de bloqueo giratorio.', 'Dispensador mecánico de acción suave calibre 28/410 con tubo de inmersión recortable a la altura del envase. Entrega una dosis constante de 2.0 ml por pulsación.', 'PP / Resorte de Acero Inoxidable', '2.0 ml por disparo', '28/410', 1, 1, 5, '2026-11-30 01:08:18', '2026-11-30 01:08:18');
INSERT INTO `products` (`id`, `category_id`, `subcategory_id`, `sku`, `name`, `slug`, `short_description`, `description`, `material_type`, `capacity_volume`, `neck_finish`, `is_featured`, `is_active`, `order`, `created_at`, `updated_at`) VALUES (6, 9, NULL, 'PIS-28410', 'Pistola atomizadora 28/410', 'pistola-atomizadora-28410-pis-28410', 'Gatillo pulverizador ergonómico con boquilla spray / stream.', 'Gatillo pulverizador de uso continuo con rosca 28/410. Boquilla regulable con selector de aspersión fina, chorro concentrado y seguro de cerrado.', 'Polipropileno de alto impacto', '1.2 ml por disparo', '28/410', 1, 1, 6, '2026-11-30 01:08:18', '2026-11-30 01:08:18');

DROP TABLE IF EXISTS `product_images`;
CREATE TABLE `product_images` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `product_id` bigint(20) unsigned NOT NULL,
  `image_path` varchar(255) NOT NULL,
  `alt_text` varchar(180) DEFAULT NULL,
  `is_primary` tinyint(1) NOT NULL DEFAULT 0,
  `order` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `product_images_product_id_foreign` (`product_id`),
  CONSTRAINT `product_images_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `product_images` (`id`, `product_id`, `image_path`, `alt_text`, `is_primary`, `order`, `created_at`, `updated_at`) VALUES (1, 1, 'products/BOT-120-R38.jpg', 'Botella PET 120 ml Boca R-38', 1, 1, '2026-11-30 01:38:31', '2026-11-30 01:38:31');
INSERT INTO `product_images` (`id`, `product_id`, `image_path`, `alt_text`, `is_primary`, `order`, `created_at`, `updated_at`) VALUES (2, 2, 'products/BOT-250-R28.jpg', 'Botella PET 250 ml Boca R-28', 1, 1, '2026-11-30 01:38:31', '2026-11-30 01:38:31');
INSERT INTO `product_images` (`id`, `product_id`, `image_path`, `alt_text`, `is_primary`, `order`, `created_at`, `updated_at`) VALUES (3, 3, 'products/TAR-060-R70.jpg', 'Tarro cosmético 60 g Boca R-70', 1, 1, '2026-11-30 01:38:31', '2026-11-30 01:38:31');
INSERT INTO `product_images` (`id`, `product_id`, `image_path`, `alt_text`, `is_primary`, `order`, `created_at`, `updated_at`) VALUES (4, 4, 'products/GOT-030-R18.jpg', 'Gotero ámbar 30 ml Boca R-18', 1, 1, '2026-11-30 01:38:31', '2026-11-30 01:38:31');
INSERT INTO `product_images` (`id`, `product_id`, `image_path`, `alt_text`, `is_primary`, `order`, `created_at`, `updated_at`) VALUES (5, 5, 'products/BOM-28410.jpg', 'Bomba dosificadora 28/410', 1, 1, '2026-11-30 01:38:31', '2026-11-30 01:38:31');
INSERT INTO `product_images` (`id`, `product_id`, `image_path`, `alt_text`, `is_primary`, `order`, `created_at`, `updated_at`) VALUES (6, 6, 'products/PIS-28410.jpg', 'Pistola atomizadora 28/410', 1, 1, '2026-11-30 01:38:31', '2026-11-30 01:38:31');

DROP TABLE IF EXISTS `settings`;
CREATE TABLE `settings` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `key` varchar(80) NOT NULL,
  `value` longtext DEFAULT NULL,
  `group` varchar(40) NOT NULL DEFAULT 'general',
  `type` varchar(30) NOT NULL DEFAULT 'string',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `settings_key_unique` (`key`),
  KEY `settings_group_index` (`group`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (1, 'company_name', 'Plásticos JalMex', 'general', 'string', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (2, 'company_slogan', 'Envases para la vida diaria', 'general', 'string', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (3, 'company_description', 'Soluciones integrales de empaque y distribución de envases plásticos para la industria farmacéutica, cosmética, alimentaria y química.', 'general', 'text', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (4, 'whatsapp_number', '+52 33 1234 5678', 'whatsapp', 'string', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (5, 'whatsapp_default_message', 'Hola Plásticos JalMex, me interesa cotizar un envase de su catálogo digital.', 'whatsapp', 'text', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (6, 'phone_office', '(33) 3812-3456', 'contact', 'string', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (7, 'email_contact', 'ventas@plasticosjalmex.com', 'contact', 'string', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (8, 'address', 'Av. del Plástico #1234, Parque Industrial, Guadalajara, Jalisco, México', 'contact', 'string', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (9, 'business_hours', 'Lunes a Viernes de 8:30 am a 6:30 pm | Sábados de 9:00 am a 1:00 pm', 'contact', 'string', '2026-11-30 00:36:05', '2026-11-30 00:36:05');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (10, 'whatsapp_purchases_number', '+52 33 8765 4321', 'whatsapp', 'string', '2026-11-30 02:06:12', '2026-11-30 02:06:12');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (11, 'whatsapp_multi_quote_template', 'Hola, equipo de Plásticos JalMex.

Me gustaría solicitar una cotización de los siguientes productos:

{PRODUCT_LIST}

Total de productos diferentes: {TOTAL_PRODUCTS}
Total de piezas solicitadas: {TOTAL_PIECES}

Quedo atento a su cotización.
¡Gracias!', 'whatsapp', 'text', '2026-11-30 02:06:12', '2026-11-30 02:06:12');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (12, 'legal_business_name', '[Razón Social / Persona Física Responsable de Plásticos JalMex]', 'legal', 'string', '2026-11-30 02:30:00', '2026-11-30 02:30:00');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (13, 'legal_rfc', '[RFC Pendiente de Validación Jurídica]', 'legal', 'string', '2026-11-30 02:30:00', '2026-11-30 02:30:00');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (14, 'legal_domicilio', '[Domicilio Fiscal Pendiente de Validación Jurídica, Guadalajara, Jalisco, México]', 'legal', 'string', '2026-11-30 02:30:00', '2026-11-30 02:30:00');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (15, 'legal_email_privacy', 'privacidad@plasticosjalmex.com', 'legal', 'string', '2026-11-30 02:30:00', '2026-11-30 02:30:00');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (16, 'legal_last_updated', '29 de Noviembre de 2026', 'legal', 'string', '2026-11-30 02:30:00', '2026-11-30 02:30:00');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (17, 'legal_privacy_notice', '### 1. Identidad y Domicilio del Responsable
**Plásticos JalMex** (en lo sucesivo identificado provisionalmente bajo el marcador fiscal **[Razón Social / Persona Física Responsable de Plásticos JalMex]**, con RFC provisional **[RFC Pendiente de Validación Jurídica]** y domicilio fiscal en **Av. del Plástico #1234, Parque Industrial, Guadalajara, Jalisco, México**), en estricto cumplimiento de la **Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)**, su Reglamento y los Lineamientos del Aviso de Privacidad vigentes en los Estados Unidos Mexicanos, hace de su conocimiento el presente Aviso de Privacidad Integral.

> **Nota institucional:** La presente versión constituye un borrador formal aplicable al catálogo digital. Los datos fiscales entre corchetes corresponden a marcadores de referencia que deberán ser ratificados y validados documentalmente por la representación legal de la empresa antes de su publicación definitiva.

---

### 2. Datos Personales que se Recaban
Plásticos JalMex opera exclusivamente como un catálogo digital informativo de envases plásticos y no requiere la creación obligatoria de cuentas ni contraseñas por parte de los visitantes públicos. Únicamente se recaban los datos personales que el propio titular decide proporcionar de manera libre, voluntaria e informada a través de nuestros canales de contacto (WhatsApp comercial, llamadas telefónicas o correo electrónico):

1. **Datos de identificación:** Nombre completo o nombre del representante o contacto comercial.
2. **Datos de contacto comercial y laboral:** Número de teléfono móvil (para comunicación por WhatsApp), correo electrónico y nombre de la empresa, negocio o industria a la que pertenece.
3. **Datos de ubicación y logística de cotización:** Código postal o ciudad/estado de destino (únicamente con el fin de estimar opciones de flete o envío consolidado).
4. **Datos sobre requerimientos de producto:** Especificaciones técnicas, volúmenes de compra estimados, periodicidad de consumo y tipos de tapas, botellas, bombas o envases plásticos de interés.

> **Importante:** Plásticos JalMex **NO recaba ni solicita datos personales sensibles** (tales como origen racial, estado de salud presente o futuro, información genética, creencias religiosas, filosóficas o morales, afiliación sindical, opiniones políticas o preferencia sexual). Tampoco se recaban datos bancarios ni de tarjetas de crédito/débito a través del sitio web, ya que el catálogo digital no procesa pagos en línea.

---

### 3. Finalidades del Tratamiento de los Datos Personales

#### A. Finalidades Primarias (necesarias para la atención solicitada):
Los datos personales recabados serán tratados estrictamente para las siguientes finalidades primarias indispensables:
- Atender, procesar y responder a sus solicitudes de cotización de envases plásticos y accesorios.
- Brindar asesoría técnica comercial especializada sobre compatibilidad de materiales (PET, PEAD, polipropileno, etc.), dimensiones, tipos de rosca y volumen.
- Confirmar existencias, tiempos de entrega, mínimos de compra (MOQ) y escalas de precios por mayoreo o medio mayoreo.
- Dar seguimiento directo y personalizado a la cotización vía WhatsApp, correo electrónico o llamada telefónica.
- Coordinar la entrega o envío de muestras físicas cuando el cliente así lo requiera formalmente.

#### B. Finalidades Secundarias (no indispensables):
- Plásticos JalMex **NO utiliza sus datos personales para finalidades secundarias ni mercadotecnia masiva no solicitada (spam)**.
- No enviamos boletines publicitarios automáticos ni comercializamos bases de datos. En caso de que en el futuro se pretendan implementar finalidades secundarias de prospección comercial, se solicitará previamente su consentimiento expreso mediante los mecanismos legales correspondientes.

---

### 4. Transferencias de Datos Personales
Sus datos personales **NO serán vendidos, arrendados, cedidos ni transferidos a terceras empresas o personas ajenas a Plásticos JalMex**, excepto en los siguientes supuestos estrictamente contemplados por el artículo 37 de la LFPDPPP:
- Cuando la transferencia sea legalmente exigida por mandato expreso de una autoridad judicial o administrativa mexicana competente.
- A empresas transportistas o de paquetería consolidada, limitándose exclusivamente a los datos indispensables para coordinar la cotización o envío de muestras o pedidos acordados directamente con el cliente.

---

### 5. Medios y Procedimiento para Ejercer los Derechos ARCO
Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (**Acceso**). Asimismo, es su derecho solicitar la corrección de su información personal en caso de que esté desactualizada, sea inexacta o incompleta (**Rectificación**); que la eliminemos de nuestros registros o bases de datos cuando considere que la misma no está siendo utilizada conforme a los principios, deberes y obligaciones previstos en la ley (**Cancelación**); así como oponerse al uso de sus datos personales para fines específicos (**Oposición**). Estos derechos se conocen como **Derechos ARCO**.

Para el ejercicio de cualquiera de los derechos ARCO, el titular o su representante legal debidamente acreditado deberá enviar una solicitud por escrito al siguiente correo electrónico:

- **Correo electrónico de privacidad:** `privacidad@plasticosjalmex.com` o a `ventas@plasticosjalmex.com`
- **Asunto del correo:** "Solicitud de Derechos ARCO — [Nombre del Titular]"

La solicitud deberá contener:
1. Nombre completo del titular y medio de contacto para comunicarle la respuesta (correo electrónico).
2. Documento oficial vigente que acredite la identidad del titular (o poder notarial si actúa a través de representante).
3. Descripción clara y precisa de los datos personales respecto de los que se busca ejercer alguno de los derechos ARCO.
4. Cualquier elemento o documento que facilite la localización de los datos personales en nuestros registros.

El responsable comunicará la determinación adoptada en un plazo máximo de **20 (veinte) días hábiles**, contados desde la fecha en que se recibió la solicitud, y de resultar procedente, se hará efectiva dentro de los **15 (quince) días hábiles** siguientes a la fecha en que se comunique la respuesta.

---

### 6. Procedimiento para Revocar el Consentimiento
Usted puede revocar en cualquier momento el consentimiento que, en su caso, nos haya otorgado para el tratamiento de sus datos personales. Sin embargo, es importante considerar que no en todos los casos podremos atender su solicitud o concluir el uso de forma inmediata, debido a obligaciones legales subsistentes.

Para revocar su consentimiento, deberá presentar su solicitud siguiendo el mismo procedimiento y requisitos indicados en el apartado anterior para el ejercicio de derechos ARCO.

---

### 7. Limitación del Uso o Divulgación de Datos Personales
Con el fin de que usted pueda limitar el uso y divulgación de su información personal, le informamos que puede inscribirse en el Registro Público para Evitar Publicidad (REPEP) de la Procuraduría Federal del Consumidor (PROFECO), en caso de no desear recibir comunicaciones publicitarias. Adicionalmente, Plásticos JalMex no realiza campañas de difusión masiva automatizada.

---

### 8. Cambios y Modificaciones al Aviso de Privacidad
El presente Aviso de Privacidad puede sufrir modificaciones, cambios o actualizaciones derivadas de nuevos requerimientos legales, de nuestras propias necesidades operativas por los productos que comercializamos, o por cambios en nuestro modelo de atención.

Cualquier modificación será notificada y puesta a disposición del público a través de esta misma página web (`/aviso-de-privacidad`), señalando en el encabezado la fecha de la última actualización. Le recomendamos visitar periódicamente esta sección.

---

### 9. Responsable de Privacidad y Medios de Contacto
Si tiene cualquier duda sobre el tratamiento de sus datos personales, puede comunicarse con nosotros:
- **Área responsable:** Departamento de Atención Comercial y Privacidad de Datos.
- **Correo electrónico:** `privacidad@plasticosjalmex.com`
- **Teléfono:** `(33) 3812-3456`
- **Domicilio:** Av. del Plástico #1234, Parque Industrial, Guadalajara, Jalisco, México', 'legal', 'text', '2026-11-30 02:30:00', '2026-11-30 02:30:00');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (18, 'legal_terms_conditions', '### 1. Aceptación de los Términos
El acceso, navegación y uso del sitio web y catálogo digital de **Plásticos JalMex** atribuye la condición de usuario e implica la aceptación plena, voluntaria y sin reservas de todos y cada uno de los términos y condiciones aquí estipulados. Si el usuario no está de acuerdo con alguno de ellos, deberá abstenerse de utilizar este sitio.

---

### 2. Uso del Sitio Web
Este sitio web ha sido diseñado para proporcionar información comercial a personas físicas y morales interesadas en el suministro de envases y recipientes plásticos al mayoreo y medio mayoreo en México. El usuario se compromete a hacer un uso lícito, diligente y de buena fe de los contenidos, herramientas de búsqueda y cotización que ofrece el portal.

---

### 3. Naturaleza Exclusiva de Catálogo Digital (No es Tienda en Línea)
Queda expresamente manifestado y convenido que:
- **Plásticos JalMex es un catálogo digital informativo.**
- **El sitio web NO es una tienda en línea (e-commerce transaccional).**
- **El sitio web NO realiza cobros en línea, transacciones bancarias, domiciliación ni procesamiento de tarjetas de crédito o débito.**
- En ningún apartado del sitio se solicitarán datos financieros ni contraseñas de cuentas bancarias.

---

### 4. Información de Productos y Precios Públicos
- **Sin precios públicos fijos:** El catálogo digital **no publica precios de venta al público en general**. Los precios de los envases plásticos, tapas y bombas dosificadoras están sujetos a escalas por volumen, costos de materias primas (resinas plásticas), tipos de empaque y condiciones de entrega.
- **Disponibilidad:** La presencia de un producto en el catálogo digital refleja la oferta comercial general de Plásticos JalMex, pero no garantiza disponibilidad inmediata de inventario. La existencia real en bodega y tiempos de producción deberán ser corroborados directamente por el equipo de ventas.

---

### 5. Imágenes y Características Ilustrativas
- Las fotografías, modelos tridimensionales, gráficos y fichas técnicas presentadas en el sitio web tienen carácter **estrictamente ilustrativo y de referencia visual**.
- Los tonos de color, transparencia, brillo, textura y dimensiones pueden exhibir ligeras variaciones respecto al producto físico final debido a tolerancias industriales del proceso de inyección/soplado, lotes de resina, o calibración de monitores y dispositivos móviles.
- Se recomienda a los clientes solicitar muestras físicas de los envases antes de compras de alto volumen o formulaciones químicas especiales para verificar compatibilidad hermética y química con su producto.

---

### 6. Solicitudes de Cotización y Carrito de Cotización
- La funcionalidad denominada **«Mi cotización»** o carrito de cotización es una herramienta tecnológica para compilar una lista preliminar de envases de interés y facilitar su consulta consolidada.
- **Agregar productos al carrito de cotización NO constituye una compra, apartado, reservación de inventario ni orden vinculante.**
- El usuario puede modificar cantidades, agregar o eliminar productos en cualquier momento de manera local en su dispositivo sin costo ni compromiso alguno.

---

### 7. Comunicación Comercial por WhatsApp
- El envío de una solicitud de cotización mediante enlaces directos a WhatsApp (`wa.me`) consiste en la apertura de un canal de comunicación voluntario entre el usuario y el departamento de ventas o compras de Plásticos JalMex.
- **La generación o envío del mensaje predeterminado por WhatsApp NO representa una confirmación de pedido, factura ni compromiso de entrega.**
- Toda cotización formal, condiciones de pago, tiempo de despacho, flete y orden de compra formal será convenida y ratificada de mutuo acuerdo entre el personal comercial de Plásticos JalMex y el cliente fuera del entorno de esta plataforma web.

---

### 8. Propiedad Intelectual e Industrial
Todos los contenidos que integran este sitio web, incluyendo de forma enunciativa pero no limitativa: signos distintivos, marcas registradas o en trámite, logotipo de Plásticos JalMex, lemas comerciales, textos, descripciones técnicas, diseño gráfico, código fuente e interfaz de usuario, son propiedad exclusiva de Plásticos JalMex o de sus respectivos licenciantes, encontrándose protegidos por la Ley Federal del Derecho de Autor y la Ley Federal de Protección a la Propiedad Industrial de México.
Queda estrictamente prohibida su copia, distribución, reproducción parcial o total, ingeniería inversa o aprovechamiento comercial no autorizado.

---

### 9. Uso Permitido y Conductas Prohibidas
Queda expresamente prohibido a los usuarios:
1. Realizar ataques de denegación de servicio (DoS/DDoS), inyecciones de código malicioso o vulnerar la seguridad del servidor.
2. Utilizar robots, spiders, scrapers o herramientas automatizadas para la extracción masiva de datos o imágenes con fines de competencia desleal.
3. Hacerse pasar por personal o representante comercial oficial de Plásticos JalMex.
4. Utilizar la marca o logotipo de la empresa para promover productos ajenos.

---

### 10. Limitación de Responsabilidad
Plásticos JalMex no se hace responsable por:
- Interrupciones temporales, fallas en el servicio de alojamiento (hosting), mantenimiento o incompatibilidad con navegadores específicos.
- Fallas, caídas o bloqueos atribuibles a la plataforma de mensajería externa WhatsApp (Meta Platforms, Inc.).
- Errores u omisiones tipográficas involuntarias en especificaciones técnicas de los envases, las cuales serán aclaradas por escrito en la cotización formal emitida por el asesor.

---

### 11. Modificaciones a los Términos y Condiciones
Plásticos JalMex se reserva el derecho de actualizar, modificar o reemplazar cualquiera de estos términos y condiciones en cualquier momento sin previo aviso, entrando en vigor a partir de su publicación en el sitio web.

---

### 12. Legislación Aplicable y Jurisdicción
Para la interpretación, cumplimiento y ejecución de los presentes términos y condiciones, las partes se someten expresamente a las leyes federales aplicables de los Estados Unidos Mexicanos y a la jurisdicción de los tribunales competentes de la ciudad de **Guadalajara, Jalisco**, renunciando a cualquier otro fuero que por razón de sus domicilios presentes o futuros pudiera corresponderles.', 'legal', 'text', '2026-11-30 02:30:00', '2026-11-30 02:30:00');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (19, 'legal_cookie_policy', '### 1. ¿Qué son las Cookies?
Las cookies son pequeños archivos de texto que los sitios web almacenan en el navegador de su computadora, tableta o teléfono inteligente cuando usted los visita. Tienen como finalidad permitir que el sitio web funcione de manera segura, recuerde información básica sobre su sesión y mejore su experiencia de navegación.

---

### 2. ¿Para qué se utilizan las Cookies en este sitio?
En **Plásticos JalMex**, el uso de cookies se rige por principios de transparencia, proporcionalidad y mínima recolección.
Nuestro sitio web **NO contiene herramientas de publicidad invasiva, NO utiliza redes de rastreo cruzado ni vende perfiles de navegación a terceros**.

---

### 3. Cookies y Tecnologías Utilizadas en Plásticos JalMex

Tras la inspección técnica de nuestra plataforma web, informamos a los usuarios que únicamente se emplean las siguientes tecnologías:

#### A. Cookies Técnicas y de Seguridad Estrictamente Necesarias
Estas cookies son indispensables para la navegación y el funcionamiento seguro de la plataforma. Sin ellas, el sitio web no puede operar de forma segura:

| Nombre de la Cookie | Proveedor / Origen | Propósito y Función | Tipo y Duración |
| :--- | :--- | :--- | :--- |
| **`XSRF-TOKEN`** | Servidor propio (`plasticosjalmex.com`) | Cookie de seguridad criptográfica diseñada para mitigar y prevenir ataques de falsificación de peticiones en sitios cruzados (*Cross-Site Request Forgery* o CSRF) en formularios web. | Técnica / Esencial. Expira al finalizar la sesión del navegador. |
| **`plasticos_jalmex_session`** *(o `laravel_session`)* | Servidor propio (`plasticosjalmex.com`) | Identificador de sesión encriptado para mantener el estado temporal seguro de la navegación y el acceso administrativo autorizado. | Técnica / Esencial. Expira habitualmente tras 120 minutos de inactividad o al cerrar el navegador. |

> **Declaración de cookies de terceros:** El sitio web de Plásticos JalMex **NO instala cookies de terceros ni servicios de analítica invasiva o perfiles publicitarios (tales como Facebook Pixel, Google Ads o cookies de retargeting)**. Los enlaces que dirigen hacia WhatsApp (`wa.me`) son hipervínculos externos directos que abren la aplicación en una pestaña independiente bajo los propios términos y políticas de Meta Platforms.

---

### 4. Almacenamiento Local del Navegador (`localStorage`)
A diferencia de las cookies, el almacenamiento local (*localStorage*) es una tecnología del navegador que permite almacenar datos de forma persistente en su propio dispositivo sin transmitirlos automáticamente al servidor en cada petición HTTP, lo que ahorra ancho de banda y protege su privacidad.

- **Identificador utilizado:** `jalmex_quote_cart_v1`
- **Finalidad:** Conservar la lista de productos y cantidades que usted decide agregar a su lista preliminar de cotización mientras explora nuestro catálogo digital.
- **Datos almacenados:** Exclusivamente el identificador numérico de producto y la cantidad deseada (por ejemplo: `[{"productId": 1, "quantity": 100}]`). No contiene datos personales ni bancarios.
- **Permanencia:** Los datos permanecen únicamente en la memoria local de su navegador hasta que usted decida pulsar el botón «Vaciar cotización» en la página `/cotizacion`, o limpie la memoria caché de su navegador.

---

### 5. Cómo Administrar, Desactivar o Eliminar Cookies
Usted puede restringir, bloquear o borrar las cookies de este sitio web o de cualquier otra página a través de las opciones de configuración de su navegador de Internet. Cada navegador tiene un procedimiento diferente:

- **Google Chrome:** Menú > Configuración > Privacidad y seguridad > Cookies y otros datos de sitios.
- **Mozilla Firefox:** Menú > Ajustes > Privacidad y seguridad > Cookies y datos del sitio.
- **Microsoft Edge:** Menú > Configuración > Cookies y permisos del sitio > Administrar y eliminar cookies.
- **Apple Safari (macOS / iOS):** Preferencias / Ajustes > Safari > Privacidad > Bloquear todas las cookies.

> **Tome en cuenta:** Si desactiva o bloquea las cookies técnicas necesarias (`XSRF-TOKEN`), es posible que algunas funciones de seguridad de los formularios del sitio web no respondan adecuadamente.

---

### 6. Actualizaciones a esta Política de Cookies
Plásticos JalMex podrá modificar esta Política de Cookies en función de exigencias legislativas, técnicas o de nuevas funcionalidades incorporadas al sitio. Cualquier cambio sustancial será publicado en esta misma sección indicando la fecha de última actualización.', 'legal', 'text', '2026-11-30 02:30:00', '2026-11-30 02:30:00');
INSERT INTO `settings` (`id`, `key`, `value`, `group`, `type`, `created_at`, `updated_at`) VALUES (20, 'legal_quotation_policy', '### 1. Filosofía Comercial de Plásticos JalMex
En **Plásticos JalMex** nos especializamos en la comercialización y distribución de envases plásticos, botellas, tapas, tarros y bombas dosificadoras para sectores industriales, farmacéuticos, cosméticos, alimentarios y de limpieza.
Nuestro modelo de atención es **consultivo y personalizado**: entendemos que cada cliente maneja formulaciones, requerimientos de hermeticidad, volúmenes de consumo y escalas de compra distintas. Por tal motivo, no comercializamos mediante una tienda en línea automática, sino mediante un **proceso de cotización directa y asesoría ejecutiva**.

---

### 2. Paso a Paso del Proceso de Cotización

```
[1. Explorar Catálogo] ➔ [2. Agregar a Cotización] ➔ [3. Revisar en /cotizacion] ➔ [4. Enviar a WhatsApp] ➔ [5. Atención Comercial Personalizada]
```

#### Paso 1: Exploración del Catálogo Digital
El visitante puede navegar por familias de productos (Botellas PET y PEAD, Tapas, Bombas atomizadoras, Tarros cosméticos, Goteros, etc.), consultar sus capacidades (mililitros / onzas), tipo de rosca (ej. 28/410, 24/410, R-38), materiales y colores disponibles.

#### Paso 2: Selección y Cantidades
En cada tarjeta de producto o en su ficha individual detallada, el usuario encontrará el botón **«Agregar a cotización»**, permitiéndole seleccionar la cantidad aproximada requerida (desde piezas de muestra hasta millares).

#### Paso 3: Revisión en la Página «Mi Cotización» (`/cotizacion`)
Al ingresar a la sección de cotización, el cliente podrá:
- Visualizar el resumen consolidado de los modelos elegidos con su código (SKU), nombre e imagen de referencia.
- Modificar libremente las cantidades requeridas con los botones `+` y `-`.
- Eliminar artículos que ya no desee consultar o vaciar la lista por completo.
- Observar el total de piezas y modelos diferentes solicitados (sin costos ni precios finales fijados).

#### Paso 4: Preparación del Mensaje y Conexión con WhatsApp
- Al hacer clic en el botón verde **«Solicitar Cotización por WhatsApp»**, el sistema valida automáticamente la disponibilidad de los productos seleccionados y redacta un mensaje formal estructurado con el desglose exacto de su lista.
- La plataforma abrirá una ventana o aplicación oficial de WhatsApp con el número del **Departamento de Compras y Cotizaciones** (`+52 33 1234 5678`).

---

### 3. Aspectos Clave sobre el Envío por WhatsApp
- **El mensaje se prepara en el navegador del usuario:** El sitio web genera el texto estructurado, pero **no envía mensajes automáticos sin su intervención**.
- **El usuario debe presionar "Enviar" manualmente:** Abrir WhatsApp no equivale a enviar la solicitud; el cliente tiene en todo momento la libertad de revisar el mensaje, agregar notas adicionales sobre su código postal o dudas técnicas, y pulsar voluntariamente el botón de envío en su WhatsApp.
- **Sin obligación de compra:** Preparar una cotización, consultar productos o enviar un mensaje por WhatsApp **NO genera ninguna obligación legal, compromiso de pago ni contrato vinculante de compra** para el cliente ni para Plásticos JalMex.

---

### 4. Revisión y Respuesta por el Equipo Comercial
Una vez que el mensaje es recibido en nuestro WhatsApp de compras:
1. Un ejecutivo de ventas asignado revisará la solicitud en horario laboral.
2. Se verificarán existencias físicas en almacén, tiempos de surtido y si el producto requiere producción especial por color o acabado.
3. Se aplicará la escala de precios correspondiente al volumen solicitado (menudeo, medio mayoreo o mayoreo por pallet/tarima).
4. Se informará sobre el Mínimo de Compra (MOQ) aplicable al tipo de envase y opciones de recolección local o flete foráneo a su ciudad.
5. El cliente recibirá una **cotización formal detallada en archivo PDF o mensaje oficial** con vigencia de precios especificada.

---

### 5. Vigencia de Precios y Condiciones Comerciales
- Debido a las fluctuaciones en los costos de las resinas plásticas vírgenes y los tipos de cambio de materias primas internacionales, los precios informados en las cotizaciones emitidas por nuestro equipo tendrán la vigencia temporal expresada en el documento formal respectivo.
- Plásticos JalMex no asegura precios ni existencias hasta que la orden de compra y el anticipo o pago acordado entre las partes haya sido formalizado y confirmado por nuestro departamento administrativo.', 'legal', 'text', '2026-11-30 02:30:00', '2026-11-30 02:30:00');

DROP TABLE IF EXISTS `activity_logs`;
CREATE TABLE `activity_logs` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `user_name` varchar(120) NOT NULL,
  `action` varchar(50) NOT NULL,
  `module` varchar(60) NOT NULL,
  `subject_id` bigint(20) unsigned DEFAULT NULL,
  `subject_label` varchar(200) DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(500) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `activity_logs_user_id_index` (`user_id`),
  KEY `activity_logs_module_index` (`module`),
  KEY `activity_logs_created_at_index` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


DROP TABLE IF EXISTS `sessions`;
CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) unsigned DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


DROP TABLE IF EXISTS `password_reset_tokens`;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS=1;
COMMIT;
