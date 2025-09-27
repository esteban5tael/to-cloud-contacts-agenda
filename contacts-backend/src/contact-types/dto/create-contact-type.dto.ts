// Importación de decoradores de validación de class-validator para validar datos de entrada
import {
    IsString, // Valida que el campo sea una cadena de texto
    IsNotEmpty, // Valida que el campo no esté vacío
    MinLength, // Valida la longitud mínima de caracteres
    MaxLength, // Valida la longitud máxima de caracteres
    IsOptional, // Marca el campo como opcional
} from "class-validator";
// Importación de decorador Transform de class-transformer para transformar datos
import { Transform } from "class-transformer";

/**
 * DTO (Data Transfer Object) para la creación de nuevos tipos de contacto.
 *
 * Esta clase define la estructura y validaciones necesarias para crear
 * tipos de contacto en el sistema. Utiliza decoradores de class-validator
 * para garantizar la integridad de los datos recibidos.
 *
 * @class CreateContactTypeDto
 *
 * Atributos:
 * - name: string - Nombre del tipo de contacto (obligatorio, 2-100 caracteres)
 * - description?: string - Descripción opcional del tipo (máximo 1000 caracteres)
 *
 * Validaciones aplicadas:
 * - Validación de tipos de datos (string)
 * - Validación de longitud de campos
 * - Transformación automática para limpieza de espacios
 * - Mensajes de error personalizados en español
 *
 * Casos de uso:
 * - Creación de nuevos tipos de contacto (Trabajo, Personal, Emergencia, etc.)
 * - Validación automática en endpoints de API REST
 * - Sanitización de datos de entrada del usuario
 *
 * Ejemplo de uso:
 * ```typescript
 * const newContactType: CreateContactTypeDto = {
 *   name: "Trabajo",
 *   description: "Contactos relacionados con el ámbito laboral"
 * };
 * ```
 */
// Definición de la clase DTO para creación de tipos de contacto
export class CreateContactTypeDto {
    // Campo obligatorio: nombre del tipo de contacto
    @IsString({ message: "El nombre debe ser una cadena de texto" }) // Valida que sea string
    @IsNotEmpty({ message: "El nombre es obligatorio" }) // Valida que no esté vacío
    @MinLength(2, {
        // Valida longitud mínima
        message: "El nombre debe tener al menos 2 caracteres",
    })
    @MaxLength(100, {
        // Valida longitud máxima
        message: "El nombre no puede exceder 100 caracteres",
    })
    @Transform(({ value }) => value?.trim()) // Elimina espacios al inicio y final
    name: string; // Propiedad de tipo string obligatoria

    // Campo opcional: descripción del tipo de contacto
    @IsOptional() // Marca el campo como opcional
    @IsString({
        // Valida que sea string si se proporciona
        message: "La descripción debe ser una cadena de texto",
    })
    @MaxLength(1000, {
        // Limita la longitud máxima
        message: "La descripción no puede exceder 1000 caracteres",
    })
    @Transform(({ value }) => value?.trim()) // Elimina espacios al inicio y final
    description?: string; // Propiedad opcional de tipo string
}
