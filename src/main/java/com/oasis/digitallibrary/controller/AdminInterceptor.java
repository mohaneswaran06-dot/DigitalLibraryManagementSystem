
package com.oasis.digitallibrary.controller;

import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

@Component
public class AdminInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(
            HttpServletRequest request,
            HttpServletResponse response,
            Object handler) throws Exception {

        String path = request.getRequestURI();

        // Allow login page and login submission
        if (path.equals("/login") || path.equals("/admin/login")) {
            return true;
        }

        // Allow public CSS, JavaScript and images
        if (path.startsWith("/css/") ||
            path.startsWith("/js/") ||
            path.startsWith("/images/") ||
            path.equals("/favicon.ico")) {
            return true;
        }

        // Check admin session
        HttpSession session = request.getSession(false);

        if (session != null &&
            Boolean.TRUE.equals(session.getAttribute("adminLoggedIn"))) {
            return true;
        }

        response.sendRedirect("/login");
        return false;
    }
}
