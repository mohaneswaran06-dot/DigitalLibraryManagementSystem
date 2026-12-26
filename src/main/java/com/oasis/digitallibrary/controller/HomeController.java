
package com.oasis.digitallibrary.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import jakarta.servlet.http.HttpSession;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home(HttpSession session, Model model) {

        Boolean loggedIn =
                (Boolean) session.getAttribute("adminLoggedIn");

        model.addAttribute("adminLoggedIn",
                Boolean.TRUE.equals(loggedIn));

        return "index";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }
}
