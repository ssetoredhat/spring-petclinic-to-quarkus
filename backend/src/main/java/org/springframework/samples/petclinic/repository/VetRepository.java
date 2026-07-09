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
package org.springframework.samples.petclinic.repository;

import io.quarkus.cache.CacheResult;
import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import io.quarkus.panache.common.Page;
import jakarta.enterprise.context.ApplicationScoped;
import org.springframework.samples.petclinic.entity.Vet;

import java.util.List;

/**
 * Repository class for <code>Vet</code> domain objects.
 *
 * @author Ken Krebs
 * @author Juergen Hoeller
 * @author Sam Brannen
 * @author Michael Isvy
 */
@ApplicationScoped
public class VetRepository implements PanacheRepositoryBase<Vet, Integer> {

	/**
	 * Retrieve all <code>Vet</code>s from the data store.
	 * @return a List of <code>Vet</code>s
	 */
	@CacheResult(cacheName = "vets")
	public List<Vet> findAllVets() {
		return listAll();
	}

	/**
	 * Retrieve all <code>Vet</code>s from data store with pagination
	 * @param page Page number (0-based)
	 * @param size Page size
	 * @return a List of <code>Vet</code>s
	 */
	@CacheResult(cacheName = "vets")
	public List<Vet> findAllVets(int page, int size) {
		return findAll().page(Page.of(page, size)).list();
	}

	/**
	 * Count all <code>Vet</code>s in the data store
	 * @return total count of vets
	 */
	public long countAllVets() {
		return count();
	}

}
