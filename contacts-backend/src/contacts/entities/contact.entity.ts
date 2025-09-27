// Importación de decoradores de TypeORM para definir la estructura de la entidad
import {
    Column, // Decorador para definir columnas de la tabla
    CreateDateColumn, // Decorador para timestamp de creación automática
    DeleteDateColumn, // Decorador para soft delete con timestamp
    Entity, // Decorador para marcar la clase como entidad de base de datos
    Index, // Decorador para crear índices en la base de datos
    ManyToOne, // Decorador para relaciones muchos a uno
    PrimaryGeneratedColumn, // Decorador para clave primaria auto-generada
    UpdateDateColumn, // Decorador para timestamp de actualización automática
} from "typeorm";
// Importación de la entidad ContactType para establecer la relación ManyToOne
import { ContactType } from "../../contact-types/entities/contact-type.entity";

/**
 * Entidad que representa los contactos en el sistema de agenda.
 *
 * Esta entidad define la estructura de datos para almacenar información
 * de contactos personales o profesionales. Utiliza TypeORM para mapear
 * la clase a la tabla 'contacts' en la base de datos.
 *
 * @class Contact
 * @entity contacts
 *
 * Atributos:
 * - id: number - Identificador único auto-generado
 * - fullName: string - Nombre completo del contacto (máx. 200 caracteres, único)
 * - phone: string - Número telefónico (máx. 20 caracteres)
 * - email: string - Dirección de correo electrónico (máx. 255 caracteres, único)
 * - address: string - Dirección física del contacto (opcional)
 * - notes: string - Notas adicionales sobre el contacto (opcional)
 * - type: ContactType - Tipo de contacto (relación con ContactType)
 * - createdAt: Date - Fecha de creación del registro
 * - updatedAt: Date - Fecha de última actualización del registro
 * - deletedAt?: Date - Fecha de eliminación lógica (soft delete)
 *
 * Relaciones:
 * - ManyToOne con ContactType: Múltiples contactos pueden tener el mismo tipo
 *
 * Características especiales:
 * - Soft delete implementado (los registros no se eliminan físicamente)
 * - Auditoría automática con timestamps de creación y actualización
 * - Índices únicos en 'fullName' y 'email' para evitar duplicados
 * - Relación obligatoria con ContactType
 *
 * Restricciones:
 * - El nombre completo debe ser único en el sistema
 * - El email debe ser único en el sistema
 * - Debe estar asociado a un tipo de contacto válido
 *
 * Casos de uso:
 * - Almacenamiento de información de contactos personales y profesionales
 * - Gestión de agenda de contactos
 * - Organización de contactos por tipo
 * - Búsqueda y filtrado de contactos
 * - Mantenimiento del historial de contactos (soft delete)
 *
 * Ejemplo de uso:
 * ```typescript
 * const contact = new Contact();
 * contact.fullName = "Ana García López";
 * contact.phone = "+57 300 1234567";
 * contact.email = "ana.garcia@email.com";
 * contact.address = "Carrera 15 #80-25, Bogotá";
 * contact.notes = "Cliente VIP de la empresa";
 * contact.type = workContactType;
 * ```
 */
@Entity({ name: "contacts" }) // Decorador que marca la clase como entidad de TypeORM
export class Contact {
    // Definición de la clase entidad Contact

    @PrimaryGeneratedColumn("increment") // Clave primaria auto-incremental
    id: number; // Identificador único del contacto

    @Index({
        // Índice único para evitar nombres duplicados
        unique: true,
    })
    @Column({
        // Decorador para definir columna del nombre completo
        name: "full_name", // Nombre de la columna en la base de datos
        type: "varchar", // Tipo de dato: cadena de caracteres variable
        length: 200, // Longitud máxima de 200 caracteres
        nullable: false, // Campo obligatorio, no puede ser nulo
    })
    fullName: string; // Nombre completo del contacto (único)

    @Column({ type: "varchar", length: 20, nullable: false }) // Columna para número telefónico
    phone: string; // Número de teléfono del contacto

    @Index({
        // Índice único para evitar emails duplicados
        unique: true,
    })
    @Column({ type: "varchar", length: 255, nullable: false }) // Columna para email con restricción de unicidad
    email: string; // Dirección de correo electrónico (único)

    @Column({ type: "text", nullable: true }) // Columna opcional para dirección física
    address: string; // Dirección física del contacto (opcional)

    @Column({ type: "text", nullable: true }) // Columna opcional para notas adicionales
    notes: string; // Notas adicionales sobre el contacto (opcional)

    @ManyToOne(
        // Decorador para relación muchos a uno
        () => ContactType, // Entidad relacionada (ContactType)
        (contactType) => contactType.contacts, // Campo en ContactType que apunta a esta entidad
        {
            nullable: false, // Relación obligatoria, no permite valores nulos
            onDelete: "CASCADE", // Eliminar contacto cuando se elimina el tipo
        }
    )
    type: ContactType; // Tipo de contacto asociado (obligatorio)

    @CreateDateColumn({ name: "created_at" }) // Timestamp automático de creación
    createdAt: Date; // Fecha y hora de creación del registro

    @UpdateDateColumn({ name: "updated_at" }) // Timestamp automático de actualización
    updatedAt: Date; // Fecha y hora de última actualización

    @DeleteDateColumn({ name: "deleted_at" }) // Timestamp para soft delete
    deletedAt?: Date; // Fecha y hora de eliminación lógica (opcional)
}
