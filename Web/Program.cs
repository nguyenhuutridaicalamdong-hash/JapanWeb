var builder = WebApplication.CreateBuilder(args);

// Thêm các dịch vụ vào vùng chứa (container).
builder.Services.AddControllersWithViews();

var app = builder.Build();

// Cấu hình đường ống xử lý yêu cầu HTTP (HTTP request pipeline).
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // Giá trị HSTS mặc định là 30 ngày. Bạn có thể muốn thay đổi giá trị này cho các kịch bản sản xuất, xem https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}


app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
