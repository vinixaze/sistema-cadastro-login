package com.example.resource;

import com.example.dto.UserRegistrationDTO;
import com.example.dto.LoginDTO;
import com.example.dto.LoginResponseDTO;
import com.example.service.UserService;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("/api/users")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class UserResource {

    @Inject
    UserService userService;

    @POST
    @Path("/register")
    public Response register(UserRegistrationDTO dto) {
        try {
            if (userService.findByUsername(dto.username) != null) {
                return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\": \"Username already exists\"}")
                    .build();
            }
            userService.register(dto);
            return Response.status(Response.Status.CREATED)
                .entity("{\"message\": \"User registered successfully\"}")
                .build();
        } catch (Exception e) {
            e.printStackTrace();
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                .entity("{\"error\": \"Registration failed: " + e.getMessage() + "\"}")
                .build();
        }
    }

    @POST
    @Path("/login")
    public Response login(LoginDTO dto) {
        try {
            boolean authenticated = userService.authenticate(dto);
            if (authenticated) {
                return Response.ok(new LoginResponseDTO(true, "Login successful")).build();
            }
            return Response.status(Response.Status.UNAUTHORIZED)
                .entity(new LoginResponseDTO(false, "Invalid credentials"))
                .build();
        } catch (Exception e) {
            e.printStackTrace();
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                .entity(new LoginResponseDTO(false, "Login failed"))
                .build();
        }
    }
}