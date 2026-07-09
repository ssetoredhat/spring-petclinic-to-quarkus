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

import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Exception mapper for validation errors.
 */
@Provider
public class ValidationExceptionMapper implements ExceptionMapper<ConstraintViolationException> {

	@Override
	public Response toResponse(ConstraintViolationException exception) {
		List<FieldErrorDto> fieldErrors = new ArrayList<>();

		for (ConstraintViolation<?> violation : exception.getConstraintViolations()) {
			String fieldName = violation.getPropertyPath().toString();
			// Extract just the field name (remove method name prefix if present)
			int lastDot = fieldName.lastIndexOf('.');
			if (lastDot >= 0) {
				fieldName = fieldName.substring(lastDot + 1);
			}
			fieldErrors.add(new FieldErrorDto(fieldName, violation.getMessage()));
		}

		ErrorResponse errorResponse = new ErrorResponse(LocalDateTime.now(), 400, "Bad Request",
				"Validation failed", fieldErrors);

		return Response.status(Response.Status.BAD_REQUEST).entity(errorResponse).build();
	}

}
