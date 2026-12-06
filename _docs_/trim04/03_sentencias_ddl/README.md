# 03 · Sentencias DML y programación de la BD — Control Store

> En la plantilla del curso esta carpeta corresponde a las **sentencias DML**. Aquí están las sentencias
> de **manipulación** de datos y la **programación** de la base (triggers, vistas y procedimientos).

> Copias para la entrega del trimestre. Los originales están en
> [`database/03_sentencias_dml/`](../../../database/03_sentencias_dml/) y
> [`database/04_programacion_db/`](../../../database/04_programacion_db/).

## DML
| Archivo | Qué es |
|---|---|
| `01_db_dml_datos.sql` | Datos de prueba: mínimo 10 registros por tabla (contraseñas ya con bcrypt) |
| `02_db_dml_una_tabla.sql` | `SELECT` con `WHERE`, `ORDER BY`, `LIKE`, `BETWEEN`, funciones de agregación, `UPDATE` y `DELETE` controlados |
| `03_db_dml_multitabla.sql` | `INNER JOIN`, `LEFT/RIGHT JOIN` y subconsultas |

## Programación de la base
| Archivo | Qué es |
|---|---|
| `01_triggers.sql` | Triggers: total de la venta, control de precios, costo de domicilio, bloqueo de usuarios, administrador único |
| `02_views.sql` | Vistas para reportes (ventas, inventario con stock bajo, usuarios y roles) |
| `03_procedures.sql` | Procedimientos: listar stock bajo, ventas por fecha, permisos, agregar producto a venta, anular venta, cerrar caja |

### Evidencias
![Carga de datos](dml_01_carga_datos_consola.png)
![Verificación de arqueos](dml_02_verificacion_arqueos.png)
![Tildes correctas](dml_03_tildes_correctas.png)
![INNER JOIN de una factura](dml_04_inner_join_factura.png)
![Subconsulta correlacionada](dml_05_subconsulta_correlacionada.png)
![Vistas](programacion_01_vistas.png)
![Procedimientos](programacion_02_procedimientos.png)
