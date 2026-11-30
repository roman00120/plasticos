# Suite de Pruebas Automatizadas de Catálogo — Plásticos JalMex

## 1. Resumen de Pruebas

Para asegurar que el desarrollo del sitio público opere a la perfección y no genere regresiones sobre el panel administrativo de la Fase 2, se creó la suite de pruebas `PublicCatalogTest.php`.

- **Total de Pruebas Ejecutadas:** 57 (46 de Fase 2 + 11 de Fase 3)
- **Total de Aserciones:** 271
- **Resultado:** 100% Exitosas (57 Passed, 0 Failed)
- **Tiempo de Ejecución:** ~18.5 segundos

---

## 2. Detalle de Pruebas de la Fase 3 (`PublicCatalogTest.php`)

| Nombre de la Prueba | Validación |
|---|---|
| `test_home_page_renders_successfully` | Verifica que `/` responda HTTP 200, renderice el componente `Public/Home` y entregue las categorías y productos destacados. |
| `test_catalog_index_shows_only_published_products` | Verifica que `/catalogo` responda HTTP 200 y omita rigurosamente los productos en estado borrador. |
| `test_catalog_search_filters_products_correctly` | Verifica que la búsqueda por texto filtre por SKU/nombre y retorne 0 resultados cuando no hay coincidencias. |
| `test_catalog_category_page_renders` | Comprueba que `/categorias/{slug}` cargue la familia y sus modelos asociados. |
| `test_inactive_category_returns_404` | **Regla de Seguridad:** Verifica que una categoría desactivada responda estrictamente con HTTP 404. |
| `test_product_detail_page_renders_for_published_product` | Verifica que `/producto/{slug}` cargue la ficha técnica con galería y atributos. |
| `test_draft_product_returns_404_for_public` | **Regla de Seguridad Crítica:** Comprueba que un producto en borrador devuelva HTTP 404 a visitantes no autenticados. |
| `test_contact_page_renders_with_company_settings` | Verifica que `/contacto` entregue la información comercial dinámica (WhatsApp, teléfonos, correos). |
| `test_about_page_renders` | Comprueba que `/nosotros` responda HTTP 200 con el componente `Public/About`. |
| `test_sitemap_returns_valid_xml` | Verifica que `/sitemap.xml` devuelva encabezado `application/xml`, estructura `<urlset>` y enlaces de productos. |
| `test_robots_txt_disallows_admin` | Comprueba que `/robots.txt` exponga la directiva `Disallow: /admin/`. |

---

## 3. Ejecución de la Suite Completa

Para correr todas las pruebas del proyecto:

```bash
php artisan test
```

Para correr exclusivamente la suite pública:

```bash
php artisan test tests/Feature/PublicCatalogTest.php
```
