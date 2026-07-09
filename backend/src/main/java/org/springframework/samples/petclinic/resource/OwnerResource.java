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

import org.springframework.samples.petclinic.dto.OwnerDto;
import org.springframework.samples.petclinic.dto.PagedResponse;
import org.springframework.samples.petclinic.entity.Owner;
import org.springframework.samples.petclinic.repository.OwnerRepository;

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
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.List;
import java.util.stream.Collectors;

/**
 * REST API resource for Owner resources.
 */
@Path("/api/owners")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class OwnerResource {

	@Inject
	OwnerRepository ownerRepository;

	private static final int PAGE_SIZE = 5;

	/**
	 * Search owners by last name with pagination.
	 * @param lastName last name to search (empty for all owners)
	 * @param page page number (1-based)
	 * @return paginated response of owners
	 */
	@GET
	public PagedResponse<OwnerDto> searchOwners(@QueryParam("lastName") String lastName,
			@QueryParam("page") Integer page) {
		String searchLastName = lastName != null ? lastName : "";
		int pageNumber = page != null ? page : 1;

		// Convert 1-based page to 0-based
		int pageIndex = pageNumber - 1;

		// Get total count for pagination
		long totalCount = ownerRepository.countByLastNameStartingWith(searchLastName);
		int totalPages = (int) Math.ceil((double) totalCount / PAGE_SIZE);

		// Find owners with pagination
		List<OwnerDto> owners = ownerRepository
			.findByLastNameStartingWith(searchLastName, pageIndex, PAGE_SIZE)
			.stream()
			.map(OwnerDto::fromEntity)
			.collect(Collectors.toList());

		return new PagedResponse<>(owners, pageNumber, totalPages, totalCount);
	}

	/**
	 * Get owner by ID.
	 * @param ownerId owner ID
	 * @return owner details with pets and visits
	 */
	@GET
	@Path("/{ownerId}")
	public Response getOwner(@PathParam("ownerId") Integer ownerId) {
		Owner owner = ownerRepository.findById(ownerId);
		if (owner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}
		return Response.ok(OwnerDto.fromEntity(owner)).build();
	}

	/**
	 * Create a new owner.
	 * @param ownerDto owner data
	 * @return created owner
	 */
	@POST
	@Transactional
	public Response createOwner(@Valid OwnerDto ownerDto) {
		Owner owner = ownerDto.toEntity();
		ownerRepository.persist(owner);
		return Response.status(Response.Status.CREATED).entity(OwnerDto.fromEntity(owner)).build();
	}

	/**
	 * Update an existing owner.
	 * @param ownerId owner ID
	 * @param ownerDto updated owner data
	 * @return updated owner
	 */
	@PUT
	@Path("/{ownerId}")
	@Transactional
	public Response updateOwner(@PathParam("ownerId") Integer ownerId, @Valid OwnerDto ownerDto) {
		// Verify owner exists
		Owner existingOwner = ownerRepository.findById(ownerId);
		if (existingOwner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}

		// Prevent ID mismatch
		if (ownerDto.getId() != null && !ownerDto.getId().equals(ownerId)) {
			throw new IllegalArgumentException("Owner ID in path and body must match");
		}

		Owner owner = ownerDto.toEntity();
		owner.id = ownerId;
		owner = ownerRepository.getEntityManager().merge(owner);
		return Response.ok(OwnerDto.fromEntity(owner)).build();
	}

	/**
	 * Delete an owner.
	 * @param ownerId owner ID
	 * @return no content
	 */
	@DELETE
	@Path("/{ownerId}")
	@Transactional
	public Response deleteOwner(@PathParam("ownerId") Integer ownerId) {
		Owner owner = ownerRepository.findById(ownerId);
		if (owner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}
		ownerRepository.delete(owner);
		return Response.noContent().build();
	}

}
