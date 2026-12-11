using Microsoft.AspNetCore.Mvc;

namespace WebTest.Controllers
{
    public class IDCheckController : Controller
    {
        //Action
        public IActionResult Index()
        {
            return View();
        }

        //用C#寫一個檢查身分證字號是否合法
        //http://localhost:XXXX/IDCheck/IDNumberCheck?id=A123456789
        public string IDNumberCheck(string id)
        {
            //檢查長度是不是10碼
            if (id.Length != 10)
            {
                return "身分證字號不正確";
            }

            //檢查格式是否正確


            //檢查是否符合身分證字號規則


            return "身分證字號合法";
        }


    }
}
