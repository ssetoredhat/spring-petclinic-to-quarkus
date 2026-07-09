/*
 * Copyright 2012-2025 the original author or authors.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
package org.springframework.samples.petclinic.resource;

import java.time.LocalDate;

import org.springframework.samples.petclinic.dto.PetDto;
import org.springframework.samples.petclinic.entity.Owner;
import org.springframework.samples.petclinic.entity.Pet;
import org.springframework.samples.petclinic.entity.PetType;
import org.springframework.samples.petclinic.repository.OwnerRepository;
import org.springframework.samples.petclinic.repository.PetTypeRepository;

import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

/**
 * REST API resource for Pet resources.
 */
@Path("/api/owners/{ownerId}/pets")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class PetResource {

	@Inject
	OwnerRepository ownerRepository;

	@Inject
	PetTypeRepository petTypeRepository;

	/**
	 * Get pet by ID.
	 * @param ownerId owner ID
	 * @param petId pet ID
	 * @return pet details
	 */
	@GET
	@Path("/{petId}")
	public Response getPet(@PathParam("ownerId") Integer ownerId, @PathParam("petId") Integer petId) {
		Owner owner = ownerRepository.findById(ownerId);
		if (owner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}

		Pet pet = owner.getPet(petId);
		if (pet == null) {
			throw new IllegalArgumentException("Pet not found with id: " + petId);
		}

		return Response.ok(PetDto.fromEntity(pet)).build();
	}

	/**
	 * Add a new pet to an owner.
	 * @param ownerId owner ID
	 * @param petDto pet data
	 * @return created pet
	 */
	@POST
	@Transactional
	public Response createPet(@PathParam("ownerId") Integer ownerId, @Valid PetDto petDto) {
		Owner owner = ownerRepository.findById(ownerId);
		if (owner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}

		// Validate pet data
		validatePet(petDto, owner, null);

		// Create pet
		Pet pet = new Pet();
		pet.name = petDto.getName();
		pet.birthDate = petDto.getBirthDate();

		// Set pet type - use petTypeId if provided, otherwise fall back to type.id
		Integer petTypeId = petDto.getPetTypeId() != null ? petDto.getPetTypeId()
				: (petDto.getType() != null ? petDto.getType().getId() : null);
		if (petTypeId == null) {
			throw new IllegalArgumentException("Pet type is required");
		}
		PetType petType = petTypeRepository.findById(petTypeId);
		if (petType == null) {
			throw new IllegalArgumentException("Pet type not found with id: " + petTypeId);
		}
		pet.type = petType;

		// Add pet to owner
		owner.addPet(pet);
		ownerRepository.persist(owner);

		return Response.status(Response.Status.CREATED).entity(PetDto.fromEntity(pet)).build();
	}

	/**
	 * Update an existing pet.
	 * @param ownerId owner ID
	 * @param petId pet ID
	 * @param petDto updated pet data
	 * @return updated pet
	 */
	@PUT
	@Path("/{petId}")
	@Transactional
	public Response updatePet(@PathParam("ownerId") Integer ownerId, @PathParam("petId") Integer petId,
			@Valid PetDto petDto) {
		Owner owner = ownerRepository.findById(ownerId);
		if (owner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}

		Pet pet = owner.getPet(petId);
		if (pet == null) {
			throw new IllegalArgumentException("Pet not found with id: " + petId);
		}

		// Validate pet data
		validatePet(petDto, owner, petId);

		// Update pet
		pet.name = petDto.getName();
		pet.birthDate = petDto.getBirthDate();

		// Update pet type - use petTypeId if provided, otherwise fall back to type.id
		Integer petTypeId = petDto.getPetTypeId() != null ? petDto.getPetTypeId()
				: (petDto.getType() != null ? petDto.getType().getId() : null);
		if (petTypeId == null) {
			throw new IllegalArgumentException("Pet type is required");
		}
		PetType petType = petTypeRepository.findById(petTypeId);
		if (petType == null) {
			throw new IllegalArgumentException("Pet type not found with id: " + petTypeId);
		}
		pet.type = petType;

		ownerRepository.persist(owner);

		return Response.ok(PetDto.fromEntity(pet)).build();
	}

	/**
	 * Delete a pet.
	 * @param ownerId owner ID
	 * @param petId pet ID
	 * @return no content
	 */
	@DELETE
	@Path("/{petId}")
	@Transactional
	public Response deletePet(@PathParam("ownerId") Integer ownerId, @PathParam("petId") Integer petId) {
		Owner owner = ownerRepository.findById(ownerId);
		if (owner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}

		Pet pet = owner.getPet(petId);
		if (pet == null) {
			throw new IllegalArgumentException("Pet not found with id: " + petId);
		}

		owner.getPets().remove(pet);
		ownerRepository.persist(owner);

		return Response.noContent().build();
	}

	/**
	 * Validate pet data (similar to PetValidator logic).
	 * @param petDto pet data
	 * @param owner owner
	 * @param existingPetId existing pet ID (null for new pets)
	 */
	private void validatePet(PetDto petDto, Owner owner, Integer existingPetId) {
		// Name validation
		if (petDto.getName() == null || petDto.getName().trim().isEmpty()) {
			throw new IllegalArgumentException("Pet name is required");
		}

		// Birth date validation - cannot be in the future
		if (petDto.getBirthDate() != null && petDto.getBirthDate().isAfter(LocalDate.now())) {
			throw new IllegalArgumentException("Birth date cannot be in the future");
		}

		// Duplicate name validation (excluding self for updates)
		Pet existingPet = owner.getPet(petDto.getName());
		if (existingPet != null && !existingPet.id.equals(existingPetId)) {
			throw new IllegalArgumentException("Pet name must be unique for this owner");
		}
	}

}
