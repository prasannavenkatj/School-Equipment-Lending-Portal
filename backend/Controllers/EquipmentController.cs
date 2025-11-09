using Microsoft.AspNetCore.Mvc;
using EquipmentLending.Api.Data;
using EquipmentLending.Api.Models;

namespace EquipmentLending.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EquipmentController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EquipmentController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/equipment
        [HttpGet]
        public IActionResult GetAll()
        {
            var items = _context.Equipments.ToList();
            return Ok(items);
        }

        // GET: api/equipment/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var item = _context.Equipments.Find(id);
            if (item == null)
                return NotFound(new { message = "Equipment not found." });
            return Ok(item);
        }

        // PUT: api/equipment/{id}
        [HttpPut("{id}")]
        public IActionResult UpdateEquipment(int id, [FromBody] Equipment updated)
        {
            var existing = _context.Equipments.Find(id);
            if (existing == null)
                return NotFound(new { message = "Equipment not found." });

            existing.Name = updated.Name;
            existing.Category = updated.Category;
            existing.Condition = updated.Condition;
            existing.Quantity = updated.Quantity;
            existing.Available = updated.Available;

            _context.SaveChanges();
            return Ok(new { message = "Equipment updated successfully.", existing });
        }

        [HttpPost]
        public IActionResult AddEquipment([FromBody] Equipment eq)
        {
            if (eq == null)
             return BadRequest(new { message = "Invalid data." });

            // 🧠 Ensure 'Available' equals 'Quantity' when adding new item
            eq.Available = eq.Quantity;

            _context.Equipments.Add(eq);
            _context.SaveChanges();

            return Ok(new { message = "Equipment added successfully.", eq });
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteEquipment(int id)
        {
            var eq = _context.Equipments.Find(id);
            if (eq == null) return NotFound();
            _context.Equipments.Remove(eq);
            _context.SaveChanges();
            return Ok(new { message = "Deleted successfully." });
        }

        // GET: api/equipment/search?query=microscope&category=lab&available=true
        [HttpGet("search")]
        public IActionResult Search([FromQuery] string? query, [FromQuery] string? category, [FromQuery] bool? available)
        {
            var items = _context.Equipments.AsQueryable();

            if (!string.IsNullOrEmpty(query))
                items = items.Where(e => e.Name.ToLower().Contains(query.ToLower()));

            if (!string.IsNullOrEmpty(category))
                items = items.Where(e => e.Category.ToLower() == category.ToLower());

            if (available.HasValue && available.Value)
                items = items.Where(e => e.Available > 0);

            return Ok(items.ToList());
        }
    }
}
