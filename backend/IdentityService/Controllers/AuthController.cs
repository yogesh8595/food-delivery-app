using Microsoft.AspNetCore.Mvc;

namespace FoodDelivery.IdentityService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginPayload model)
        {
            // Simple visual testing check
            if (model.Username == "admin" && model.Secret == "password")
            {
                return Ok(new { Token = "Mock_Encrypted_JWT_Token_Value" });
            }
            return Unauthorized();
        }
    }

    public record LoginPayload(string Username, string Secret);
}