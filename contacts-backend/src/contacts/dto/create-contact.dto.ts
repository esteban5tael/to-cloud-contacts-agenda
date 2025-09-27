// Importación de decoradores de validación de class-validator para validar datos de entrada
import {
    IsString, // Valida que el campo sea una cadena de texto
    IsNotEmpty, // Valida que el campo no esté vacío
    MinLength, // Valida la longitud mínima de caracteres
    MaxLength, // Valida la longitud máxima de caracteres
    IsOptional, // Marca el campo como opcional
    IsEmail, // Valida formato de email
    IsPhoneNumber, // Valida formato de número telefónico
    IsNumber, // Valida que el campo sea un número
    IsPositive, // Valida que el número sea positivo
} from "class-validator";
// Importación de decorador Transform de class-transformer para transformar datos
import { Transform } from "class-transformer";

/**
 * DTO (Data Transfer Object) para la creación de nuevos contactos.
 *
 * Esta clase define la estructura y validaciones necesarias para crear
 * contactos en el sistema. Utiliza decoradores de class-validator para
 * garantizar la integridad y formato correcto de los datos recibidos.
 *
 * @class CreateContactDto
 *
 * Atributos:
 * - fullName: string - Nombre completo del contacto (obligatorio, 2-200 caracteres)
 * - phone: string - Número telefónico del contacto (obligatorio, máx. 20 caracteres)
 * - email: string - Dirección de correo electrónico (obligatorio, máx. 255 caracteres)
 * - address?: string - Dirección física del contacto (opcional)
 * - notes?: string - Notas adicionales sobre el contacto (opcional)
 * - typeId: number - ID del tipo de contacto (obligatorio, número positivo)
 *
 * Validaciones aplicadas:
 * - Validación de tipos de datos (string, number)
 * - Validación de longitud de campos
 * - Validación de formato de email
 * - Transformación automática para limpieza y normalización de datos
 * - Mensajes de error personalizados en español
 *
 * Transformaciones automáticas:
 * - Eliminación de espacios en blanco al inicio y final de strings
 * - Conversión de email a minúsculas para uniformidad
 *
 * Casos de uso:
 * - Creación de nuevos contactos en la agenda
 * - Validación automática en endpoints de API REST
 * - Sanitización de datos de entrada del usuario
 * - Registro de contactos desde formularios web o aplicaciones móviles
 *
 * Ejemplo de uso:
 * ```typescript
 * const newContact: CreateContactDto = {
 *   fullName: "Juan Pérez González",
 *   phone: "+57 300 1234567",
 *   email: "juan.perez@email.com",
 *   address: "Calle 123 #45-67, Bogotá",
 *   notes: "Cliente preferencial",
 *   typeId: 1
 * };
 * ```
 */
// Definición de la clase DTO para creación de contactos
export class CreateContactDto {
    // Campo obligatorio: nombre completo del contacto
    @IsString({
        // Valida que sea string
        message: "El nombre completo debe ser una cadena de texto",
    })
    @IsNotEmpty({ message: "El nombre completo es obligatorio" }) // Valida que no esté vacío
    @MinLength(2, {
        // Valida longitud mínima
        message:
            "El nombre completo debe tener al menos 2 caracteres",
    })
    @MaxLength(200, {
        // Valida longitud máxima
        message: "El nombre completo no puede exceder 200 caracteres",
    })
    @Transform(({ value }) => value?.trim()) // Elimina espacios al inicio y final
    fullName: string; // Propiedad de tipo string obligatoria

    // Campo obligatorio: número telefónico del contacto
    @IsString({ message: "El teléfono debe ser una cadena de texto" }) // Valida que sea string
    @IsNotEmpty({ message: "El teléfono es obligatorio" }) // Valida que no esté vacío
    @MaxLength(20, {
        // Limita la longitud máxima
        message: "El teléfono no puede exceder 20 caracteres",
    })
    @Transform(({ value }) => value?.trim()) // Elimina espacios al inicio y final
    phone: string; // Propiedad de tipo string obligatoria

    // Campo obligatorio: dirección de correo electrónico
    @IsEmail({}, { message: "Debe proporcionar un email válido" }) // Valida formato de email
    @IsNotEmpty({ message: "El email es obligatorio" }) // Valida que no esté vacío
    @MaxLength(255, {
        // Limita la longitud máxima
        message: "El email no puede exceder 255 caracteres",
    })
    @Transform(({ value }) => value?.trim().toLowerCase()) // Limpia espacios y convierte a minúsculas
    email: string; // Propiedad de tipo string obligatoria

    // Campo opcional: dirección física del contacto
    @IsOptional() // Marca el campo como opcional
    @IsString({
        // Valida que sea string si se proporciona
        message: "La dirección debe ser una cadena de texto",
    })
    @Transform(({ value }) => value?.trim()) // Elimina espacios al inicio y final
    address?: string; // Propiedad opcional de tipo string

    // Campo opcional: notas adicionales sobre el contacto
    @IsOptional() // Marca el campo como opcional
    @IsString({
        // Valida que sea string si se proporciona
        message: "Las notas deben ser una cadena de texto",
    })
    @Transform(({ value }) => value?.trim()) // Elimina espacios al inicio y final
    notes?: string; // Propiedad opcional de tipo string

    // Campo obligatorio: ID del tipo de contacto (referencia a ContactType)
    @IsNumber(
        // Valida que sea un número
        {},
        { message: "El tipo de contacto debe ser un número" }
    )
    @IsPositive({
        // Valida que sea un número positivo
        message: "El tipo de contacto debe ser un número positivo",
    })
    @IsNotEmpty({ message: "El tipo de contacto es obligatorio" }) // Valida que no esté vacío
    typeId: number; // ID numérico que referencia a ContactType
}
