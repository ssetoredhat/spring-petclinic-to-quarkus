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

import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import io.quarkus.panache.common.Page;
import io.quarkus.panache.common.Sort;
import jakarta.enterprise.context.ApplicationScoped;
import org.springframework.samples.petclinic.entity.Owner;

import java.util.List;

/**
 * Repository class for <code>Owner</code> domain objects.
 *
 * @author Ken Krebs
 * @author Juergen Hoeller
 * @author Sam Brannen
 * @author Michael Isvy
 * @author Wick Dynex
 */
@ApplicationScoped
public class OwnerRepository implements PanacheRepositoryBase<Owner, Integer> {

	/**
	 * Retrieve {@link Owner}s from the data store by last name, returning all owners
	 * whose last name <i>starts</i> with the given name.
	 * @param lastName Value to search for
	 * @param page Page number (0-based)
	 * @param size Page size
	 * @return a List of matching {@link Owner}s (or an empty List if none found)
	 */
	public List<Owner> findByLastNameStartingWith(String lastName, int page, int size) {
		return find("lastName LIKE ?1", Sort.by("lastName"), lastName + "%")
				.page(Page.of(page, size))
				.list();
	}

	/**
	 * Count {@link Owner}s from the data store by last name, returning the count of all owners
	 * whose last name <i>starts</i> with the given name.
	 * @param lastName Value to search for
	 * @return count of matching {@link Owner}s
	 */
	public long countByLastNameStartingWith(String lastName) {
		return count("lastName LIKE ?1", lastName + "%");
	}

}
