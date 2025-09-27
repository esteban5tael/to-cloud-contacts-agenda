/**
 * Archivo de exportaciones para DTOs de contactos.
 *
 * Este archivo centraliza y re-exporta todos los DTOs relacionados
 * con la gestión de contactos, facilitando las importaciones desde
 * otros módulos del sistema y manteniendo un punto único de acceso.
 *
 * Exportaciones disponibles:
 * - CreateContactDto: DTO para crear nuevos contactos
 * - UpdateContactDto: DTO para actualizar contactos existentes
 *
 * Propósito:
 * - Centralizar las exportaciones de DTOs del módulo de contactos
 * - Simplificar las importaciones en controllers, services y tests
 * - Mantener un punto único de acceso a los DTOs
 * - Facilitar el mantenimiento y organización del código
 * - Mejorar la legibilidad de las importaciones
 *
 * Beneficios:
 * - Evita importaciones múltiples desde diferentes archivos
 * - Facilita refactorizaciones futuras
 * - Mejora la mantenibilidad del código
 * - Proporciona una interfaz clara del módulo
 *
 * Uso recomendado:
 * ```typescript
 * // En lugar de múltiples importaciones:
 * // import { CreateContactDto } from './create-contact.dto';
 * // import { UpdateContactDto } from './update-contact.dto';
 *
 * // Usar una sola importación:
 * import { CreateContactDto, UpdateContactDto } from './dto';
 * ```
 */

// Exporta todas las clases y tipos del DTO para creación de contactos
export * from "./create-contact.dto";
// Exporta todas las clases y tipos del DTO para actualización de contactos
export * from "./update-contact.dto";
