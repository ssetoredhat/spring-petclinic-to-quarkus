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
 * Test class for {@link VetResource}.
 */
@QuarkusTest
class VetResourceTest {

	@Test
	void testGetAllVets() {
		given()
			.when().get("/api/vets/all")
			.then()
			.statusCode(200)
			.body("$", hasSize(6))
			.body("[0].firstName", is("James"))
			.body("[0].lastName", is("Carter"));
	}

	@Test
	void testGetVetsFirstPage() {
		given()
			.queryParam("page", 1)
			.when().get("/api/vets")
			.then()
			.statusCode(200)
			.body("currentPage", is(1))
			.body("totalPages", is(2))
			.body("totalItems", is(6))
			.body("content", hasSize(5));
	}

	@Test
	void testGetVetsSecondPage() {
		given()
			.queryParam("page", 2)
			.when().get("/api/vets")
			.then()
			.statusCode(200)
			.body("currentPage", is(2))
			.body("totalPages", is(2))
			.body("totalItems", is(6))
			.body("content", hasSize(1));
	}

	@Test
	void testGetVetsDefaultPage() {
		given()
			.when().get("/api/vets")
			.then()
			.statusCode(200)
			.body("currentPage", is(1));
	}

	@Test
	void testVetHasSpecialties() {
		given()
			.when().get("/api/vets/all")
			.then()
			.statusCode(200)
			.body("[1].firstName", is("Helen"))
			.body("[1].specialties", hasSize(1))
			.body("[1].specialties[0].name", is("radiology"));
	}

}
