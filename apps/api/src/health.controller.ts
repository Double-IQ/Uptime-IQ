import { Controller, Get } from "@nestjs/common";

@Controller("health")
export class HealthController {
  @Get()
  getHealth(): {
    status: "ok";
    service: "uptimeiq-api";
    timestamp: string;
  } {
    return {
      status: "ok",
      service: "uptimeiq-api",
      timestamp: new Date().toISOString(),
    };
  }
}
