package com.example.demo.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

@Documented
@Constraint(validatedBy = NameValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidName {
	String message() default "Le nom doit contenir uniquement des lettres, espaces et tirets";
	Class<?>[] groups() default {};
	Class<? extends Payload>[] payload() default {};
}
