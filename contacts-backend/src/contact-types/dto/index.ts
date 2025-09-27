/**
 * Archivo de exportaciones para DTOs de tipos de contacto.
 *
 * Este archivo centraliza y re-exporta todos los DTOs relacionados
 * con la gestión de tipos de contacto, facilitando las importaciones
 * desde otros módulos del sistema.
 *
 * Exportaciones disponibles:
 * - CreateContactTypeDto: DTO para crear nuevos tipos de contacto
 * - UpdateContactTypeDto: DTO para actualizar tipos de contacto existentes
 *
 * Propósito:
 * - Centralizar las exportaciones de DTOs del módulo
 * - Simplificar las importaciones en otros archivos
 * - Mantener un punto único de acceso a los DTOs
 * - Facilitar el mantenimiento y organización del código
 *
 * Uso recomendado:
 * ```typescript
 * import { CreateContactTypeDto, UpdateContactTypeDto } from './dto';
 * ```
 */

// Exporta todas las clases y tipos del DTO para creación de tipos de contacto
export * from "./create-contact-type.dto";
// Exporta todas las clases y tipos del DTO para actualización de tipos de contacto
export * from "./update-contact-type.dto";
