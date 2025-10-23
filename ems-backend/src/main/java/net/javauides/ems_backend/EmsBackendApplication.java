package net.javauides.ems_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.jdbc.autoconfigure.DataSourceAutoConfiguration;

@SpringBootApplication
public class EmsBackendApplication {

	public static void main(String[] args) {

        SpringApplication.run(EmsBackendApplication.class, args);

	}

}
