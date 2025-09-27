// Importación de PartialType para crear DTOs de actualización con campos opcionales
import { PartialType } from "@nestjs/mapped-types";
// Importación del DTO base para la creación de contactos
import { CreateContactDto } from "./create-contact.dto";

/**
 * DTO (Data Transfer Object) para la actualización de contactos existentes.
 *
 * Esta clase extiende CreateContactDto utilizando PartialType, convirtiendo
 * todos los campos obligatorios del DTO de creación en campos opcionales.
 * Esto permite realizar actualizaciones parciales sin requerir todos los campos.
 *
 * @class UpdateContactDto
 * @extends PartialType<CreateContactDto>
 *
 * Atributos heredados (todos opcionales):
 * - fullName?: string - Nombre completo del contacto (2-200 caracteres)
 * - phone?: string - Número telefónico del contacto (máximo 20 caracteres)
 * - email?: string - Dirección de correo electrónico (máximo 255 caracteres)
 * - address?: string - Dirección física del contacto
 * - notes?: string - Notas adicionales sobre el contacto
 * - typeId?: number - ID del tipo de contacto (número positivo)
 *
 * Validaciones aplicadas:
 * - Mantiene todas las validaciones del DTO de creación
 * - Todos los campos son opcionales para permitir actualizaciones parciales
 * - Transformaciones automáticas para limpieza y normalización de datos
 * - Mensajes de error personalizados en español
 *
 * Casos de uso:
 * - Actualización completa de un contacto existente
 * - Actualización parcial (solo ciertos campos) de un contacto
 * - Operaciones PATCH en endpoints REST para modificar contactos
 * - Mantenimiento y corrección de información de contactos
 * - Actualización masiva de campos específicos
 *
 * Ejemplo de uso:
 * ```typescript
 * // Actualización parcial - solo el teléfono
 * const updateData: UpdateContactDto = {
 *   phone: "+57 300 9876543"
 * };
 *
 * // Actualización de múltiples campos
 * const partialUpdate: UpdateContactDto = {
 *   email: "nuevo.email@ejemplo.com",
 *   address: "Nueva dirección 456",
 *   notes: "Información actualizada"
 * };
 *
 * // Actualización completa
 * const fullUpdate: UpdateContactDto = {
 *   fullName: "María Rodríguez Silva",
 *   phone: "+57 301 2345678",
 *   email: "maria.rodriguez@email.com",
 *   address: "Avenida 789 #12-34, Medellín",
 *   notes: "Contacto VIP actualizado",
 *   typeId: 2
 * };
 * ```
 */
// Definición de la clase DTO que hereda de PartialType para actualizaciones
export class UpdateContactDto extends PartialType(CreateContactDto) {
    // Esta clase hereda automáticamente todos los campos de CreateContactDto
    // como propiedades opcionales, manteniendo todas las validaciones y transformaciones
    // PartialType convierte cada campo obligatorio en opcional usando el modificador '?'
}
