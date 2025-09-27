// Importación de la entidad Contact para establecer la relación OneToMany
import { Contact } from "src/contacts/entities/contact.entity";
// Importación de decoradores de TypeORM para definir la estructura de la entidad
import {
    Column, // Decorador para definir columnas de la tabla
    CreateDateColumn, // Decorador para timestamp de creación automática
    DeleteDateColumn, // Decorador para soft delete con timestamp
    Entity, // Decorador para marcar la clase como entidad de base de datos
    Index, // Decorador para crear índices en la base de datos
    ManyToOne, // Decorador para relaciones muchos a uno
    OneToMany, // Decorador para relaciones uno a muchos
    PrimaryGeneratedColumn, // Decorador para clave primaria auto-generada
    UpdateDateColumn, // Decorador para timestamp de actualización automática
} from "typeorm";

/**
 * Entidad que representa los tipos de contacto en el sistema.
 *
 * Esta entidad define la estructura de datos para categorizar los contactos
 * en diferentes tipos (ej: Trabajo, Personal, Emergencia, etc.). Utiliza
 * TypeORM para mapear la clase a la tabla 'contact_types' en la base de datos.
 *
 * @class ContactType
 * @entity contact_types
 *
 * Atributos:
 * - id: number - Identificador único auto-generado
 * - name: string - Nombre único del tipo de contacto (máx. 100 caracteres)
 * - description?: string - Descripción opcional del tipo de contacto
 * - contacts: Contact[] - Relación con los contactos que pertenecen a este tipo
 * - createdAt: Date - Fecha de creación del registro
 * - updatedAt: Date - Fecha de última actualización del registro
 * - deletedAt?: Date - Fecha de eliminación lógica (soft delete)
 *
 * Relaciones:
 * - OneToMany con Contact: Un tipo de contacto puede tener múltiples contactos
 *
 * Características especiales:
 * - Soft delete implementado (los registros no se eliminan físicamente)
 * - Auditoría automática con timestamps de creación y actualización
 * - Índice único en el campo 'name' para evitar duplicados
 * - Cascade en las operaciones con contactos relacionados
 *
 * Casos de uso:
 * - Categorización de contactos por tipo (Trabajo, Personal, etc.)
 * - Filtrado de contactos por tipo
 * - Gestión de tipos de contacto del sistema
 * - Mantenimiento de la integridad referencial con contactos
 *
 * Ejemplo de uso:
 * ```typescript
 * const workType = new ContactType();
 * workType.name = "Trabajo";
 * workType.description = "Contactos del ámbito laboral";
 * ```
 */
@Entity({
    // Decorador que marca la clase como entidad de TypeORM
    name: "contact_types", // Nombre de la tabla en la base de datos
})
export class ContactType {
    // Definición de la clase entidad ContactType

    @PrimaryGeneratedColumn("increment") // Clave primaria auto-incremental
    id: number; // Identificador único del tipo de contacto

    @Index({ unique: true }) // Índice único para evitar nombres duplicados
    @Column({
        // Decorador para definir una columna
        type: "varchar", // Tipo de dato: cadena de caracteres variable
        length: 100, // Longitud máxima de 100 caracteres
        unique: true, // Restricción de unicidad a nivel de base de datos
        nullable: false, // Campo obligatorio, no puede ser nulo
        comment: "Nombre único del tipo de contacto", // Comentario descriptivo en la base de datos
    })
    name: string; // Nombre del tipo de contacto (ej: "Trabajo", "Personal")

    @Column({
        // Decorador para definir columna de descripción
        type: "text", // Tipo de dato: texto largo
        nullable: true, // Campo opcional, puede ser nulo
        comment: "Descripción detallada del tipo de contacto", // Comentario descriptivo en la base de datos
    })
    description?: string; // Descripción opcional del tipo de contacto

    @OneToMany(
        // Decorador para relación uno a muchos
        () => Contact, // Entidad relacionada (Contact)
        (contact) => contact.type, // Campo en Contact que apunta a esta entidad
        {
            cascade: true, // Operaciones en cascada (guardar, actualizar)
            onDelete: "CASCADE", // Eliminación en cascada de contactos relacionados
        }
    )
    contacts: Contact[]; // Array de contactos que pertenecen a este tipo

    @CreateDateColumn({ name: "created_at" }) // Timestamp automático de creación
    createdAt: Date; // Fecha y hora de creación del registro

    @UpdateDateColumn({
        // Timestamp automático de actualización
        name: "updated_at", // Nombre de la columna en la base de datos
    })
    updatedAt: Date; // Fecha y hora de última actualización

    @DeleteDateColumn({
        // Timestamp para soft delete
        name: "deleted_at", // Nombre de la columna en la base de datos
    })
    deletedAt?: Date; // Fecha y hora de eliminación lógica (opcional)
}
