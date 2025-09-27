// Importación de PartialType para crear DTOs de actualización con campos opcionales
import { PartialType } from "@nestjs/mapped-types";
// Importación del DTO base para la creación de tipos de contacto
import { CreateContactTypeDto } from "./create-contact-type.dto";

/**
 * DTO (Data Transfer Object) para la actualización de tipos de contacto existentes.
 *
 * Esta clase extiende CreateContactTypeDto utilizando PartialType, convirtiendo
 * todos los campos obligatorios del DTO de creación en campos opcionales.
 * Esto permite realizar actualizaciones parciales sin requerir todos los campos.
 *
 * @class UpdateContactTypeDto
 * @extends PartialType<CreateContactTypeDto>
 *
 * Atributos heredados (todos opcionales):
 * - name?: string - Nombre del tipo de contacto (2-100 caracteres)
 * - description?: string - Descripción del tipo de contacto (máximo 1000 caracteres)
 *
 * Validaciones aplicadas:
 * - Mantiene todas las validaciones del DTO de creación
 * - Todos los campos son opcionales para permitir actualizaciones parciales
 * - Transformaciones automáticas para limpieza de espacios en blanco
 * - Mensajes de error personalizados en español
 *
 * Casos de uso:
 * - Actualización completa de un tipo de contacto existente
 * - Actualización parcial (solo ciertos campos) de un tipo de contacto
 * - Operaciones PATCH en endpoints REST para modificar tipos de contacto
 * - Mantenimiento y gestión de tipos de contacto del sistema
 *
 * Ejemplo de uso:
 * ```typescript
 * // Actualización parcial - solo el nombre
 * const updateData: UpdateContactTypeDto = {
 *   name: "Trabajo Remoto"
 * };
 *
 * // Actualización completa
 * const fullUpdate: UpdateContactTypeDto = {
 *   name: "Contactos Empresariales",
 *   description: "Contactos de clientes y proveedores de la empresa"
 * };
 * ```
 */
// Definición de la clase DTO que hereda de PartialType para actualizaciones
export class UpdateContactTypeDto extends PartialType(
    CreateContactTypeDto
) {
    // Esta clase hereda automáticamente todos los campos de CreateContactTypeDto
    // como propiedades opcionales, manteniendo todas las validaciones y transformaciones
    // PartialType convierte cada campo obligatorio en opcional usando el modificador '?'
}
