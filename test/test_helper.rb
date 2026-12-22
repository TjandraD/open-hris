ENV["RAILS_ENV"] ||= "test"

# SimpleCov must start before the application loads.
require "fileutils"
require "simplecov"
# Delete old results, or an earlier run can hide an uncovered line.
FileUtils.rm_rf(File.expand_path("../coverage", __dir__))
SimpleCov.start do
  cover "{app,lib}/**/*.rb"
  merge_subprocesses true
  coverage :line, minimum: 100
end

require_relative "../config/environment"
require "rails/test_help"

module ActiveSupport
  class TestCase
    # Run tests in parallel with specified workers
    parallelize(workers: :number_of_processors)

    # Setup all fixtures in test/fixtures/*.yml for all tests in alphabetical order.
    fixtures :all

    # Add more helper methods to be used by all tests here...
  end
end
