<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<jsp:useBean id="points" class="org.exampleMirax.old.UserAreaDatas" scope="session" />
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<c:forEach var="data" items="${points.areaDataList}">
    <tr>
        <td>${data.x}</td>
        <td>${data.y}</td>
        <td>${data.r}</td>
        <td>${data.result}</td>
        <td>${data.time}</td>
        <td>${data.executionTime}</td>
    </tr>
</c:forEach>
