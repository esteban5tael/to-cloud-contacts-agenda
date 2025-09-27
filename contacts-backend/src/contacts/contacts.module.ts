// Importación del decorador Module de NestJS para definir módulos
import { Module } from "@nestjs/common";
// Importación del servicio que contiene la lógica de negocio para contactos
import { ContactsService } from "./contacts.service";
// Importación del controlador que maneja las rutas HTTP para contactos
import { ContactsController } from "./contacts.controller";
// Importación del módulo TypeORM para integración con base de datos
import { TypeOrmModule } from "@nestjs/typeorm";
// Importación de la entidad Contact para configurar TypeORM
import { Contact } from "./entities/contact.entity";
// Importación de la entidad ContactType para configurar las relaciones
import { ContactType } from "src/contact-types/entities/contact-type.entity";

/**
 * Módulo de contactos del sistema de agenda.
 *
 * Este módulo encapsula toda la funcionalidad relacionada con la gestión
 * de contactos, incluyendo el controlador, servicio y configuración de
 * la base de datos. Utiliza el patrón de módulos de NestJS para organizar
 * y encapsular la funcionalidad de manera modular y mantenible.
 *
 * @module ContactsModule
 *
 * Componentes incluidos:
 * - ContactsController: Maneja las rutas HTTP y validaciones de entrada
 * - ContactsService: Contiene la lógica de negocio y operaciones CRUD
 * - Contact Entity: Configuración de TypeORM para la entidad Contact
 * - ContactType Entity: Configuración de relaciones con tipos de contacto
 *
 * Dependencias:
 * - TypeOrmModule: Para operaciones de base de datos con Contact y ContactType
 * - ContactsService: Lógica de negocio para gestión de contactos
 * - ContactsController: Endpoints HTTP para operaciones CRUD
 *
 * Funcionalidades proporcionadas:
 * - CRUD completo para contactos (Crear, Leer, Actualizar, Eliminar)
 * - Validación de datos de entrada mediante DTOs
 * - Gestión de relaciones con ContactType
 * - Soft delete para preservar integridad referencial
 * - Búsqueda y filtrado de contactos
 * - Validación de unicidad de nombres y emails
 *
 * Endpoints expuestos:
 * - GET /contacts - Listar todos los contactos
 * - GET /contacts/:id - Obtener un contacto específico
 * - POST /contacts - Crear nuevo contacto
 * - PATCH /contacts/:id - Actualizar contacto existente
 * - DELETE /contacts/:id - Eliminar contacto (soft delete)
 * - GET /contacts/search - Buscar contactos por criterios
 * - GET /contacts/type/:typeId - Filtrar contactos por tipo
 *
 * Relaciones gestionadas:
 * - Cada contacto pertenece a un tipo de contacto (ManyToOne)
 * - Validación de integridad referencial con ContactType
 * - Eliminación en cascada cuando se elimina un tipo de contacto
 *
 * Casos de uso:
 * - Gestión de agenda personal o empresarial
 * - Organización de contactos por categorías (Trabajo, Personal, etc.)
 * - Búsqueda rápida de información de contactos
 * - Mantenimiento del historial de contactos
 * - Integración con sistemas CRM o de comunicación
 *
 * Validaciones implementadas:
 * - Unicidad de nombres completos y emails
 * - Validación de formato de email
 * - Validación de longitud de campos
 * - Verificación de existencia de tipos de contacto
 */
@Module({
    // Decorador que define la configuración del módulo
    controllers: [ContactsController], // Array de controladores que maneja este módulo
    imports: [
        // Array de módulos importados que este módulo necesita
        TypeOrmModule.forFeature([
            // Configuración de TypeORM para las entidades
            ContactType, // Entidad ContactType para relaciones
            Contact, // Entidad Contact principal del módulo
        ]),
    ],
    providers: [ContactsService], // Array de proveedores (servicios) disponibles en este módulo
})
export class ContactsModule {} // Definición de la clase del módulo (vacía por convención)
