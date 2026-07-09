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
import java.util.logging.Logger;

/**
 * Exception mapper for all other exceptions.
 */
@Provider
public class GeneralExceptionMapper implements ExceptionMapper<Exception> {

	private static final Logger LOG = Logger.getLogger(GeneralExceptionMapper.class.getName());

	@Override
	public Response toResponse(Exception exception) {
		// Log the full stack trace for debugging
		LOG.severe("Internal Server Error: " + exception.getMessage());
		exception.printStackTrace();

		ErrorResponse errorResponse = new ErrorResponse(LocalDateTime.now(), 500, "Internal Server Error",
				exception.getMessage(), null);

		return Response.status(Response.Status.INTERNAL_SERVER_ERROR).entity(errorResponse).build();
	}

}
