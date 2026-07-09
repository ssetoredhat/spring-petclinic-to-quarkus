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
package org.springframework.samples.petclinic.exception;

import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

import java.time.LocalDateTime;

/**
 * Exception mapper for illegal argument exceptions (resource not found, business rule
 * violations).
 */
@Provider
public class IllegalArgumentExceptionMapper implements ExceptionMapper<IllegalArgumentException> {

	@Override
	public Response toResponse(IllegalArgumentException exception) {
		// Determine if it's a not found or bad request based on message
		Response.Status status = exception.getMessage() != null && exception.getMessage().contains("not found")
				? Response.Status.NOT_FOUND : Response.Status.BAD_REQUEST;

		ErrorResponse errorResponse = new ErrorResponse(LocalDateTime.now(), status.getStatusCode(),
				status.getReasonPhrase(), exception.getMessage(), null);

		return Response.status(status).entity(errorResponse).build();
	}

}
