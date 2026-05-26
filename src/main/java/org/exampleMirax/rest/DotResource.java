package org.exampleMirax.rest;

import jakarta.enterprise.context.SessionScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.exampleMirax.db.AttemptsManager;
import org.exampleMirax.model.AttemptBean;
import org.exampleMirax.service.AreaCheck;
import org.primefaces.model.FilterMeta;
import org.primefaces.model.LazyDataModel;
import org.primefaces.model.SortMeta;

import java.util.List;
import java.util.Map;


@SessionScoped
@Path("/dot")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class DotResource extends LazyDataModel<AttemptBean> {

    @Inject
    private AttemptsManager manager;

    @Override
    public int count(Map<String, FilterMeta> map) {
        return manager.getAttemptsCount();
    }

    @GET
    @Override
    public List<AttemptBean> load(int first, int pageSize, Map<String, SortMeta> map, Map<String, FilterMeta> map1) {
        return manager.getAttemptsList(first, pageSize);
    }

    @POST
    public Response createDot(AttemptBean attempt) {
        System.out.println("ПРИШЕЛ POST");
        System.out.println("x: " + attempt.getX() + ", y: " + attempt.getY() + ", r: " + attempt.getR());
        new AreaCheck().handleAttempt(attempt);
        return Response
                .status(201)
                .entity(manager.addAttempt(attempt))
                .build();
    }
}