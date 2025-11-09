using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EquipmentLending.Api.Data;
using EquipmentLending.Api.Models;

namespace EquipmentLending.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RequestController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RequestController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/request
        [HttpGet]
        public IActionResult GetAll()
        {
            var requests = _context.Requests
                .Include(r => r.User)
                .Include(r => r.Equipment)
                .ToList();

            return Ok(requests);
        }

        // POST: api/request/borrow
        [HttpPost("borrow")]
        public IActionResult Borrow([FromBody] Request req)
        {
            var equipment = _context.Equipments.Find(req.EquipmentId);
            var user = _context.Users.Find(req.UserId);

            if (equipment == null || user == null)
                return BadRequest(new { message = "Invalid user or equipment." });

            if (equipment.Available <= 0)
                return BadRequest(new { message = "Item not available." });

            // Prevent overlapping bookings by the same user for same item
            bool alreadyBorrowed = _context.Requests.Any(r =>
                r.EquipmentId == req.EquipmentId &&
                r.UserId == req.UserId &&
                (r.Status == "Pending" || r.Status == "Approved"));


            if (alreadyBorrowed)
                return BadRequest(new { message = "User already borrowed this item." });

            req.Status = "Pending";
            req.RequestDate = DateTime.Now;

            _context.Requests.Add(req);
            _context.SaveChanges();

            return Ok(new { message = "Borrow request submitted.", req });
        }

        // PUT: api/request/approve/{id}
        [HttpPut("approve/{id}")]
        public IActionResult Approve(int id)
        {
            var request = _context.Requests.Include(r => r.Equipment).FirstOrDefault(r => r.Id == id);
            if (request == null)
                return NotFound(new { message = "Request not found." });

            if (request.Status != "Pending")
                return BadRequest(new { message = "Request already processed." });

            if (request.Equipment.Available <= 0)
                return BadRequest(new { message = "No items available to approve." });

            request.Status = "Approved";
            request.Equipment.Available -= 1;
            _context.SaveChanges();

            return Ok(new { message = "Request approved.", request });
        }

        // PUT: api/request/reject/{id}
        [HttpPut("reject/{id}")]
        public IActionResult Reject(int id)
        {
            var request = _context.Requests.Find(id);
            if (request == null)
                return NotFound(new { message = "Request not found." });

            request.Status = "Rejected";
            _context.SaveChanges();

            return Ok(new { message = "Request rejected." });
        }

        // PUT: api/request/return/{id}
        [HttpPut("return/{id}")]
        public IActionResult Return(int id)
        {
            var request = _context.Requests.Include(r => r.Equipment).FirstOrDefault(r => r.Id == id);
            if (request == null)
                return NotFound(new { message = "Request not found." });

            if (request.Status != "Approved")
                return BadRequest(new { message = "Only approved requests can be returned." });

            request.Status = "Returned";
            request.ReturnDate = DateTime.Now;
            request.Equipment.Available += 1;

            _context.SaveChanges();

            return Ok(new { message = "Item returned successfully.", request });
        }
    }
}
