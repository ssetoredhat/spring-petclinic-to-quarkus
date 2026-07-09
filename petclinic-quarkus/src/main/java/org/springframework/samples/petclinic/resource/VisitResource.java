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
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.samples.petclinic.dto.VisitDto;
import org.springframework.samples.petclinic.entity.Owner;
import org.springframework.samples.petclinic.entity.Pet;
import org.springframework.samples.petclinic.entity.Visit;
import org.springframework.samples.petclinic.repository.OwnerRepository;

import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

/**
 * REST API resource for Visit resources.
 */
@Path("/api/owners/{ownerId}/pets/{petId}/visits")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class VisitResource {

	@Inject
	OwnerRepository ownerRepository;

	/**
	 * Get all visits for a pet.
	 * @param ownerId owner ID
	 * @param petId pet ID
	 * @return list of visits
	 */
	@GET
	public Response getVisits(@PathParam("ownerId") Integer ownerId, @PathParam("petId") Integer petId) {
		Owner owner = ownerRepository.findById(ownerId);
		if (owner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}

		Pet pet = owner.getPet(petId);
		if (pet == null) {
			throw new IllegalArgumentException("Pet not found with id: " + petId);
		}

		List<VisitDto> visits = pet.getVisits().stream().map(VisitDto::fromEntity).collect(Collectors.toList());

		return Response.ok(visits).build();
	}

	/**
	 * Create a new visit for a pet.
	 * @param ownerId owner ID
	 * @param petId pet ID
	 * @param visitDto visit data
	 * @return created visit
	 */
	@POST
	@Transactional
	public Response createVisit(@PathParam("ownerId") Integer ownerId, @PathParam("petId") Integer petId,
			@Valid VisitDto visitDto) {
		Owner owner = ownerRepository.findById(ownerId);
		if (owner == null) {
			throw new IllegalArgumentException("Owner not found with id: " + ownerId);
		}

		Pet pet = owner.getPet(petId);
		if (pet == null) {
			throw new IllegalArgumentException("Pet not found with id: " + petId);
		}

		// Validate visit date is in the future
		if (visitDto.getDate() != null && !visitDto.getDate().isAfter(LocalDate.now())) {
			throw new IllegalArgumentException("Visit date must be after today");
		}

		// Create visit
		// Note: There is a known issue with H2 IDENTITY generation in Quarkus
		// that causes "insert into visits (visit_date,description,id) values (?,?,default)"
		// to conflict with existing records. This works in Spring Boot but not in Quarkus.
		// TODO: Investigate Hibernate/Panache ID generation strategy
		Visit visit = visitDto.toEntity();
		owner.addVisit(petId, visit);
		ownerRepository.persist(owner);

		return Response.status(Response.Status.CREATED).entity(VisitDto.fromEntity(visit)).build();
	}

}
