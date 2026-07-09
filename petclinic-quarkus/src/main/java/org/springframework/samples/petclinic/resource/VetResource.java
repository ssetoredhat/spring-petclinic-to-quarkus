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

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.samples.petclinic.dto.PagedResponse;
import org.springframework.samples.petclinic.dto.VetDto;
import org.springframework.samples.petclinic.repository.VetRepository;

import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.MediaType;

/**
 * REST API resource for Vet resources.
 */
@Path("/api/vets")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class VetResource {

	@Inject
	VetRepository vetRepository;

	private static final int PAGE_SIZE = 5;

	/**
	 * Get all vets without pagination.
	 * @return list of all vets
	 */
	@GET
	@Path("/all")
	public List<VetDto> getAllVets() {
		return vetRepository.findAllVets().stream().map(VetDto::fromEntity).collect(Collectors.toList());
	}

	/**
	 * Get paginated vets.
	 * @param page page number (1-based)
	 * @return paginated response of vets
	 */
	@GET
	public PagedResponse<VetDto> getVets(@QueryParam("page") Integer page) {
		int pageNumber = page != null ? page : 1;

		// Convert 1-based page to 0-based
		int pageIndex = pageNumber - 1;

		// Get total count for pagination
		long totalCount = vetRepository.countAllVets();
		int totalPages = (int) Math.ceil((double) totalCount / PAGE_SIZE);

		// Find vets with pagination
		List<VetDto> vets = vetRepository.findAllVets(pageIndex, PAGE_SIZE)
			.stream()
			.map(VetDto::fromEntity)
			.collect(Collectors.toList());

		return new PagedResponse<>(vets, pageNumber, totalPages, totalCount);
	}

}
