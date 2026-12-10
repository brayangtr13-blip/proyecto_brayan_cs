# 04 · Seguridad de la base de datos — Control Store

Esquema de seguridad desde el SGBD: usuarios y roles de MySQL con **mínimo privilegio**
(`GRANT` / `REVOKE`), contraseñas cifradas con **bcrypt**, bloqueo tras 3 intentos fallidos,
auditoría y copias de seguridad con `mysqldump`.

> Copias para la entrega del trimestre. El original está en
> [`database/05_seguridad_db/`](../../../database/05_seguridad_db/).

| Archivo | Qué es |
|---|---|
| `01_usuarios_privilegios.sql` | Roles y usuarios de MySQL, privilegios, verificación de bcrypt y respaldo/restauración |

### Evidencias
![Respaldo antes de cambios](seguridad_01_respaldo_antes_de_cambios.png)
![Hashes bcrypt de 60 caracteres](seguridad_02_hashes_bcrypt_largo_60.png)
![CHECK rechaza texto plano](seguridad_03_check_rechaza_texto_plano.png)
![Trigger de bloqueo y auditoría](seguridad_04_trigger_bloqueo_y_auditoria.png)
![Versión, sal y largo de bcrypt](seguridad_05_bcrypt_version_sal_largo.png)
![Hashes distintos por la sal](seguridad_06_hashes_distintos_por_la_sal.png)
![Ninguna contraseña en texto plano](seguridad_07_ninguna_en_texto_plano.png)
![Regla CHECK en information_schema](seguridad_08_regla_check_information_schema.png)
![SHOW GRANTS del cajero](seguridad_09_show_grants_cajero.png)
