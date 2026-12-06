# 01 · Base de datos — Control Store

Evidencia del diseño físico de la base de datos **`controlstore_sena`** (MySQL 8.4, `utf8mb4_spanish_ci`, 18 tablas).

> Estos archivos son **copias** para la entrega del trimestre. Los originales, los que se usan y se
> mantienen, están en [`database/01_base_datos/`](../../../database/01_base_datos/).

| Archivo | Qué es |
|---|---|
| `01_db_estructura.sql` | Script completo de la estructura: tablas, llaves, `CHECK`, índices y comentarios |
| `01_db_workbench.sql` | Script generado con *Forward Engineer* de MySQL Workbench |
| `01_db_proyecto.png` | Diagrama físico (modelo EER) en MySQL Workbench |
| `Evidencias_BD_ControlStore_Bryan_Torres.docx` | Documento de evidencias con capturas de DDL, DML, programación y seguridad (normas APA) |

## Cómo se crea la base
```bash
cd database
mysql -u root -p
SOURCE 01_base_datos/01_db_estructura.sql
SOURCE 03_sentencias_dml/01_db_dml_datos.sql
```

Ver también: [02 · DDL](../02_sentencias_ddl/) · [03 · DML y programación](../03_sentencias_ddl/) ·
[04 · Seguridad](../04_seguridad_db/) · [05 · Frontend web](../05_frontend_web/)
