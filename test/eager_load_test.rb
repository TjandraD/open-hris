require "test_helper"

class EagerLoadTest < ActiveSupport::TestCase
  test "every application file loads" do
    assert_nothing_raised { Rails.application.eager_load! }
  end
end
