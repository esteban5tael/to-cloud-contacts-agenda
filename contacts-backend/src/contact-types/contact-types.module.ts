// Importación del decorador Module de NestJS para definir módulos
import { Module } from "@nestjs/common";
// Importación del servicio que contiene la lógica de negocio para tipos de contacto
import { ContactTypesService } from "./contact-types.service";
// Importación del controlador que maneja las rutas HTTP para tipos de contacto
import { ContactTypesController } from "./contact-types.controller";
// Importación de la entidad ContactType para configurar TypeORM
import { ContactType } from "./entities/contact-type.entity";
// Importación del módulo TypeORM para integración con base de datos
import { TypeOrmModule } from "@nestjs/typeorm";

/**
 * Módulo de tipos de contacto del sistema.
 *
 * Este módulo encapsula toda la funcionalidad relacionada con la gestión
 * de tipos de contacto, incluyendo el controlador, servicio y configuración
 * de la base de datos. Utiliza el patrón de módulos de NestJS para
 * organizar y encapsular la funcionalidad de manera modular.
 *
 * @module ContactTypesModule
 *
 * Componentes incluidos:
 * - ContactTypesController: Maneja las rutas HTTP y validaciones de entrada
 * - ContactTypesService: Contiene la lógica de negocio y operaciones CRUD
 * - ContactType Entity: Configuración de TypeORM para la entidad
 *
 * Dependencias:
 * - TypeOrmModule: Para operaciones de base de datos con la entidad ContactType
 *
 * Funcionalidades proporcionadas:
 * - CRUD completo para tipos de contacto (Crear, Leer, Actualizar, Eliminar)
 * - Validación de datos de entrada mediante DTOs
 * - Gestión de relaciones con la entidad Contact
 * - Soft delete para preservar integridad referencial
 *
 * Endpoints expuestos:
 * - GET /contact-types - Listar todos los tipos de contacto
 * - GET /contact-types/:id - Obtener un tipo de contacto específico
 * - POST /contact-types - Crear nuevo tipo de contacto
 * - PATCH /contact-types/:id - Actualizar tipo de contacto existente
 * - DELETE /contact-types/:id - Eliminar tipo de contacto (soft delete)
 *
 * Casos de uso:
 * - Administración de tipos de contacto del sistema
 * - Categorización de contactos por tipo
 * - Mantenimiento de la estructura organizacional de contactos
 * - Integración con otros módulos que requieren tipos de contacto
 */
@Module({
    // Decorador que define la configuración del módulo
    controllers: [ContactTypesController], // Array de controladores que maneja este módulo
    imports: [
        // Array de módulos importados que este módulo necesita
        TypeOrmModule.forFeature([ContactType]), // Configuración de TypeORM para la entidad ContactType
    ],
    providers: [ContactTypesService], // Array de proveedores (servicios) disponibles en este módulo
})
export class ContactTypesModule {} // Definición de la clase del módulo (vacía por convención)
