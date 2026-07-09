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

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.CoreMatchers.is;
import static org.hamcrest.Matchers.hasSize;

/**
 * Test class for {@link PetTypeResource}.
 */
@QuarkusTest
class PetTypeResourceTest {

	@Test
	void testGetAllPetTypes() {
		given()
			.when().get("/api/pet-types")
			.then()
			.statusCode(200)
			.body("$", hasSize(6))
			.body("[0].name", is("bird"));
	}

	@Test
	void testPetTypesAreOrdered() {
		given()
			.when().get("/api/pet-types")
			.then()
			.statusCode(200)
			.body("[0].name", is("bird"))
			.body("[1].name", is("cat"))
			.body("[2].name", is("dog"))
			.body("[3].name", is("hamster"))
			.body("[4].name", is("lizard"))
			.body("[5].name", is("snake"));
	}

}
