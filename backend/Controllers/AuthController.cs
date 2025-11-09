using Microsoft.AspNetCore.Mvc;
using EquipmentLending.Api.Data;
using EquipmentLending.Api.Models;

namespace EquipmentLending.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        // POST: api/auth/signup
        [HttpPost("signup")]
        public IActionResult Signup([FromBody] User user)
        {
            if (_context.Users.Any(u => u.Email == user.Email))
                return BadRequest(new { message = "Email already registered." });

            // Simple simulated token
            user.Token = Guid.NewGuid().ToString();
            _context.Users.Add(user);
            _context.SaveChanges();

            return Ok(new { message = "User registered successfully.", user });
        }

        // POST: api/auth/login
        [HttpPost("login")]
        public IActionResult Login([FromBody] User credentials)
        {
            var user = _context.Users.FirstOrDefault(u =>
                u.Email == credentials.Email && u.Password == credentials.Password);

            if (user == null)
                return Unauthorized(new { message = "Invalid credentials." });

            // Assign new token
            user.Token = Guid.NewGuid().ToString();
            _context.SaveChanges();

            return Ok(new { message = "Login successful.", user = new { user.Id, user.Name, user.Role, user.Email } });
        }
    }
}
