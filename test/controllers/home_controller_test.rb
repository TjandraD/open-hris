require "test_helper"

class HomeControllerTest < ActionDispatch::IntegrationTest
  test "shows the project name and links to the repository and the wiki" do
    get root_url

    assert_response :success
    assert_select "h1", I18n.t("app.name")
    assert_select "a[href=?]", "https://github.com/TjandraD/open-hris"
    assert_select "a[href=?]", "https://github.com/TjandraD/open-hris/wiki"
  end
end
